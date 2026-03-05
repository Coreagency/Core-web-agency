"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { User } from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export function Topbar({ locale, userName }: { locale: string; userName?: string | null }) {
  const t = useTranslations();
  const router = useRouter();
  const supabase = createClient();
  const displayName = userName?.trim();
  const title = displayName ? t("dashboard.welcomeUser", { name: displayName }) : t("dashboard.welcome");
  const subtitle = t("dashboard.dashboardLabel");

  return (
    <div className="flex items-center justify-between border-b border-border/60 bg-background/95 py-4 px-4 md:py-5 md:px-6">
      <div className="flex items-center gap-4 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden>
          <User className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        className="shrink-0 rounded-lg border-border/80 font-medium"
        onClick={async () => {
          await supabase.auth.signOut();
          toast.success(t("common.logout"));
          router.push(`/${locale}/auth`);
          router.refresh();
        }}
      >
        {t("common.logout")}
      </Button>
    </div>
  );
}
