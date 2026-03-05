import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/validators";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendLeadNotifications } from "@/lib/notifications";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const values = parsed.data;
  const priority = scoreLeadPriority(values.budgetRange, values.timeline);
  const followUpAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString();
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("leads")
    .insert({
      name: values.name,
      email: values.email,
      phone: values.phone || null,
      company: values.company || null,
      project_type: values.projectType,
      budget_range: values.budgetRange,
      timeline: values.timeline,
      goal: values.goal,
      message: values.message,
      priority,
      follow_up_at: followUpAt
    })
    .select("id, created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: "insert_failed" }, { status: 500 });
  }

  try {
    await sendLeadNotifications({
      ...values,
      id: data.id,
      createdAt: data.created_at
    });
  } catch (e) {
    console.error("[api/leads] sendLeadNotifications failed:", e);
  }

  const { error: jobError } = await supabase.from("followup_jobs").insert({
    lead_id: data.id,
    send_at: followUpAt
  });
  if (jobError) {
    console.error("[api/leads] followup_jobs insert failed:", jobError.message);
  }

  const { error: analyticsError } = await supabase.from("analytics_events").insert({
    event_name: "lead_submitted",
    locale: body.locale ?? null,
    path: body.path ?? null,
    metadata: {
      projectType: values.projectType,
      budgetRange: values.budgetRange,
      timeline: values.timeline,
      priority
    }
  });
  if (analyticsError) {
    console.error("[api/leads] analytics_events insert failed:", analyticsError.message);
  }

  return NextResponse.json({ ok: true });
}

function scoreLeadPriority(budgetRange: string, timeline: string) {
  const value = `${budgetRange} ${timeline}`.toLowerCase();
  if (/(urgent|asap|this week|2 weeks|\$10,000|\$20,000|\$30,000|\$50,000)/.test(value)) return 5;
  if (/(month|4 weeks|6 weeks|\$5,000|\$8,000|\$9,000)/.test(value)) return 4;
  if (/(quarter|2 months|3 months|\$2,000|\$3,000)/.test(value)) return 3;
  return 2;
}
