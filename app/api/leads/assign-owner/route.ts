import { NextResponse } from "next/server";
import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUserRole } from "@/lib/authz";

const schema = z.object({
  leadId: z.string().uuid(),
  ownerId: z.string().uuid().nullable(),
  ownerName: z.string().nullable()
});

export async function POST(request: Request) {
  const current = await getCurrentUserRole();
  if (!current.user) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  if (current.role !== "admin") return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const payload = await request.json();
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("leads")
    .update({
      owner_id: parsed.data.ownerId,
      owner_name: parsed.data.ownerName
    })
    .eq("id", parsed.data.leadId);

  if (error) return NextResponse.json({ error: "update_failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
