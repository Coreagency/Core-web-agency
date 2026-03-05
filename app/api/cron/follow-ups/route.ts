import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { sendLeadFollowUpEmail } from "@/lib/notifications";
import type { Lead } from "@/lib/supabase/types";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const secret = process.env.CRON_SECRET;
  if (!secret || authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const now = new Date().toISOString();
  const { data: jobs } = await supabase
    .from("followup_jobs")
    .select("*")
    .eq("status", "pending")
    .lte("send_at", now)
    .order("send_at", { ascending: true })
    .limit(20);

  let sent = 0;
  let failed = 0;

  for (const job of jobs ?? []) {
    const { data: lead } = await supabase.from("leads").select("*").eq("id", job.lead_id).single();
    if (!lead) {
      failed += 1;
      await supabase
        .from("followup_jobs")
        .update({ status: "failed", attempts: (job.attempts ?? 0) + 1, last_error: "lead_not_found" })
        .eq("id", job.id);
      continue;
    }

    const ok = await sendLeadFollowUpEmail(lead as Lead);
    if (!ok) {
      failed += 1;
      await supabase
        .from("followup_jobs")
        .update({ status: "failed", attempts: (job.attempts ?? 0) + 1, last_error: "email_send_failed" })
        .eq("id", job.id);
      continue;
    }

    sent += 1;
    const nextFollowUpAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();

    await supabase.from("followup_jobs").update({ status: "sent", attempts: (job.attempts ?? 0) + 1 }).eq("id", job.id);
    await supabase.from("leads").update({
      follow_up_count: (lead.follow_up_count ?? 0) + 1,
      last_contacted_at: now,
      follow_up_at: nextFollowUpAt,
      status: lead.status === "new" ? "contacted" : lead.status
    }).eq("id", lead.id);
    await supabase.from("followup_jobs").insert({
      lead_id: lead.id,
      send_at: nextFollowUpAt
    });
    await supabase.from("analytics_events").insert({
      event_name: "follow_up_sent",
      metadata: { leadId: lead.id, source: "cron" }
    });
  }

  return NextResponse.json({ ok: true, sent, failed, processed: (jobs ?? []).length });
}
