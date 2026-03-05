import { NextResponse } from "next/server";
import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUserRole } from "@/lib/authz";

const schema = z.object({
  profileId: z.string().uuid(),
  is_active: z.boolean()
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

  if (parsed.data.profileId === current.user.id) {
    return NextResponse.json({ error: "cannot_deactivate_self" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("profiles")
    .update({ is_active: parsed.data.is_active })
    .eq("id", parsed.data.profileId);

  if (error) return NextResponse.json({ error: "update_failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
