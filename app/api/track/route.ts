import { NextResponse } from "next/server";
import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";

const schema = z.object({
  eventName: z.string().min(2).max(80),
  locale: z.string().optional(),
  path: z.string().optional(),
  metadata: z.record(z.string(), z.any()).optional()
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      console.warn("[api/track] Missing Supabase env (NEXT_PUBLIC_SUPABASE_URL or keys)");
      return NextResponse.json({ ok: true });
    }

    const supabase = createAdminClient();
    const { error } = await supabase.from("analytics_events").insert({
      event_name: parsed.data.eventName,
      locale: parsed.data.locale ?? null,
      path: parsed.data.path ?? null,
      metadata: (parsed.data.metadata ?? {}) as object
    });

    if (error) {
      console.warn("[api/track] Insert failed:", error.message);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.warn("[api/track] Error:", e);
    return NextResponse.json({ ok: true });
  }
}
