import { NextResponse } from "next/server";
import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";
import { sendLeadFollowUpEmail } from "@/lib/notifications";
import type { Lead } from "@/lib/supabase/types";
import { getCurrentUserRole } from "@/lib/authz";

const schema = z.object({
  leadId: z.string().uuid()
});

export async function POST(request: Request) {
  const current = await getCurrentUserRole();
  if (!current.user) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  if (current.role !== "admin") {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const payload = await request.json();
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data: lead, error } = await supabase.from("leads").select("*").eq("id", parsed.data.leadId).single();
  if (error || !lead) {
    return NextResponse.json({ error: "lead_not_found" }, { status: 404 });
  }

  const sent = await sendLeadFollowUpEmail(lead as Lead);
  if (!sent) {
    return NextResponse.json({ error: "followup_send_failed" }, { status: 500 });
  }

  const now = new Date();
  const nextFollowUpAt = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 7).toISOString();

  await supabase
    .from("leads")
    .update({
      last_contacted_at: now.toISOString(),
      follow_up_at: nextFollowUpAt,
      follow_up_count: ((lead.follow_up_count as number) ?? 0) + 1,
      status: lead.status === "new" ? "contacted" : lead.status
    })
    .eq("id", parsed.data.leadId);

  await supabase
    .from("followup_jobs")
    .update({ status: "sent" })
    .eq("lead_id", parsed.data.leadId)
    .eq("status", "pending");

  await supabase.from("followup_jobs").insert({
    lead_id: parsed.data.leadId,
    send_at: nextFollowUpAt
  });

  await supabase.from("analytics_events").insert({
    event_name: "follow_up_sent",
    metadata: {
      leadId: parsed.data.leadId,
      source: "manual"
    }
  });

  return NextResponse.json({ ok: true, nextFollowUpAt });
}
