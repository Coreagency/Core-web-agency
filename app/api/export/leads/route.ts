import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUserRole } from "@/lib/authz";

export async function GET() {
  const current = await getCurrentUserRole();
  if (!current.user) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  if (current.role !== "admin") return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const supabase = createAdminClient();
  const { data } = await supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(2000);

  const header = [
    "id",
    "name",
    "email",
    "phone",
    "company",
    "project_type",
    "budget_range",
    "timeline",
    "goal",
    "status",
    "priority",
    "owner_name",
    "follow_up_at",
    "follow_up_count",
    "created_at"
  ];

  const rows = (data ?? []).map((lead) =>
    [
      lead.id,
      lead.name,
      lead.email,
      lead.phone || "",
      lead.company || "",
      lead.project_type || "",
      lead.budget_range || "",
      lead.timeline || "",
      lead.goal || "",
      lead.status,
      String(lead.priority ?? ""),
      lead.owner_name || "",
      lead.follow_up_at || "",
      String(lead.follow_up_count ?? 0),
      lead.created_at
    ]
      .map(escapeCsv)
      .join(",")
  );

  const csvBody = [header.join(","), ...rows].join("\n");
  const bom = "\uFEFF";
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(bom + csvBody, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-export-${date}.csv"`
    }
  });
}

function escapeCsv(value: string) {
  const safe = String(value).replaceAll('"', '""');
  return `"${safe}"`;
}
