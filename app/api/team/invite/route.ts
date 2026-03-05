import { NextResponse } from "next/server";
import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";
import { getCurrentUserRole } from "@/lib/authz";

const schema = z.object({
  email: z.string().email()
});

export async function POST(request: Request) {
  const current = await getCurrentUserRole();
  if (!current.user) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  if (current.role !== "admin") return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const payload = await request.json();
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) {
    console.error("[api/team/invite] NEXT_PUBLIC_SITE_URL is not set; invite links may be incorrect");
    return NextResponse.json(
      { error: "Server misconfiguration: site URL not set" },
      { status: 500 }
    );
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase.auth.admin.inviteUserByEmail(parsed.data.email, {
    redirectTo: `${siteUrl.replace(/\/$/, "")}/auth/callback`
  });

  if (error) {
    if (error.message?.includes("already been registered")) {
      return NextResponse.json({ error: "already_registered" }, { status: 409 });
    }
    return NextResponse.json({ error: error.message ?? "invite_failed" }, { status: 500 });
  }
  return NextResponse.json({ ok: true, user: data?.user?.id });
}
