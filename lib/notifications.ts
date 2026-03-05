import type { ContactFormValues } from "@/lib/validators";
import type { Lead } from "@/lib/supabase/types";

type LeadPayload = ContactFormValues & {
  id?: string;
  createdAt?: string;
  locale?: string;
};

export async function sendLeadNotifications(payload: LeadPayload) {
  const results = await Promise.allSettled([
    sendResendNotification(payload),
    sendSlackNotification(payload),
    sendWebhook(payload)
  ]);
  const [resend, slack, webhook] = results;
  if (resend.status === "rejected") {
    console.error("[notifications] Resend failed:", resend.reason);
  }
  if (slack.status === "rejected") {
    console.error("[notifications] Slack webhook failed:", slack.reason);
  }
  if (webhook.status === "rejected") {
    console.error("[notifications] Leads webhook failed:", webhook.reason);
  }
}

export async function sendLeadFollowUpEmail(lead: Lead) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.NOTIFY_EMAIL_FROM || "Core Web Agency <onboarding@resend.dev>";
  if (!apiKey) return false;

  const subject = "Quick follow-up on your project inquiry";
  const html = `
    <p>Hi ${escapeHtml(lead.name)},</p>
    <p>Thanks again for reaching out to Core Web Agency.</p>
    <p>We reviewed your inquiry${lead.project_type ? ` about <strong>${escapeHtml(lead.project_type)}</strong>` : ""} and would love to align on your goals and timeline.</p>
    <p>If this week works for you, please reply to this email and we can schedule the next step.</p>
    <p>Best regards,<br/>Core Web Agency Team</p>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [lead.email],
      subject,
      html
    })
  });

  return response.ok;
}

async function sendResendNotification(payload: LeadPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM || "Core Web Agency <onboarding@resend.dev>";
  if (!apiKey || !to) return;

  const subject = `New lead: ${payload.name} (${payload.projectType})`;
  const html = `
    <h2>New lead submitted</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(payload.phone || "-")}</p>
    <p><strong>Company:</strong> ${escapeHtml(payload.company || "-")}</p>
    <p><strong>Project Type:</strong> ${escapeHtml(payload.projectType)}</p>
    <p><strong>Budget:</strong> ${escapeHtml(payload.budgetRange)}</p>
    <p><strong>Timeline:</strong> ${escapeHtml(payload.timeline)}</p>
    <p><strong>Goal:</strong> ${escapeHtml(payload.goal)}</p>
    <p><strong>Message:</strong> ${escapeHtml(payload.message)}</p>
  `;

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html
    })
  });
}

async function sendSlackNotification(payload: LeadPayload) {
  const webhook = process.env.SLACK_WEBHOOK_URL;
  if (!webhook) return;

  const lines = [
    `*New lead* (${payload.projectType})`,
    `*Name:* ${payload.name}`,
    `*Email:* ${payload.email}`,
    `*Company:* ${payload.company || "-"}`,
    `*Budget:* ${payload.budgetRange}`,
    `*Timeline:* ${payload.timeline}`,
    `*Goal:* ${payload.goal}`,
    `*Message:* ${payload.message}`
  ];

  await fetch(webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: lines.join("\n")
    })
  });
}

async function sendWebhook(payload: LeadPayload) {
  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (!webhook) return;

  await fetch(webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      type: "lead.created",
      payload
    })
  });
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
