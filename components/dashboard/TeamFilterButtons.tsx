"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export function TeamFilterButtons({
  locale,
  currentStatus
}: {
  locale: string;
  currentStatus: "active" | "inactive";
}) {
  const t = useTranslations("teamPage");
  const base = `/${locale}/dashboard/team`;

  return (
    <div className="flex gap-2">
      <Link
        href={`${base}?status=active`}
        className={cn(
          "rounded-md border px-4 py-2 text-sm font-medium transition",
          currentStatus === "active"
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background hover:bg-muted"
        )}
      >
        {t("active")}
      </Link>
      <Link
        href={`${base}?status=inactive`}
        className={cn(
          "rounded-md border px-4 py-2 text-sm font-medium transition",
          currentStatus === "inactive"
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background hover:bg-muted"
        )}
      >
        {t("inactive")}
      </Link>
    </div>
  );
}
