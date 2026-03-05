import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUserRole } from "@/lib/authz";

export async function GET() {
  const current = await getCurrentUserRole();
  if (!current.user) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  if (current.role !== "admin") return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const supabase = createAdminClient();
  const { data } = await supabase.from("analytics_events").select("*").order("created_at", { ascending: false }).limit(5000);

  const header = ["id", "event_name", "locale", "path", "metadata", "created_at"];
  const rows = (data ?? []).map((item) =>
    [item.id, item.event_name, item.locale || "", item.path || "", JSON.stringify(item.metadata ?? {}), item.created_at]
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
      "Content-Disposition": `attachment; filename="analytics-export-${date}.csv"`
    }
  });
}

function escapeCsv(value: string) {
  const safe = String(value).replaceAll('"', '""');
  return `"${safe}"`;
}
