"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<"loading" | "done">("loading");

  useEffect(() => {
    const locale = pathname?.split("/")[1] ?? "en";
    const supabase = createClient();
    supabase.auth.getSession().then(() => {
      setStatus("done");
      router.replace(`/${locale}/dashboard`);
      router.refresh();
    });
  }, [pathname, router]);

  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <p className="text-muted-foreground">{status === "loading" ? "Signing you in..." : "Redirecting..."}</p>
    </div>
  );
}
