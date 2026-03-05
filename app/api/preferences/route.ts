import { NextResponse } from "next/server";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

const getSchema = z.object({ key: z.string().min(1) });
const postSchema = z.object({ key: z.string().min(1), value: z.unknown() });

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const parsed = getSchema.safeParse({ key: searchParams.get("key") ?? "" });
  if (!parsed.success) return NextResponse.json({ error: "invalid_key" }, { status: 400 });

  const { data } = await supabase
    .from("user_preferences")
    .select("value")
    .eq("user_id", user.id)
    .eq("key", parsed.data.key)
    .single();

  if (!data) return NextResponse.json({ value: null }, { status: 200 });
  return NextResponse.json({ value: data.value });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });

  const payload = await request.json();
  const parsed = postSchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: "invalid_payload" }, { status: 400 });

  const { error } = await supabase
    .from("user_preferences")
    .upsert(
      {
        user_id: user.id,
        key: parsed.data.key,
        value: parsed.data.value as object,
        updated_at: new Date().toISOString()
      },
      { onConflict: "user_id,key", ignoreDuplicates: false }
    );

  if (error) return NextResponse.json({ error: "save_failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
