"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "dashboard.overviewTitle",
  leads: "dashboard.leads",
  pipeline: "dashboard.pipeline",
  "follow-ups": "dashboard.followUps",
  team: "dashboard.team",
  analytics: "dashboard.analytics",
  report: "dashboard.report",
  content: "dashboard.content",
  settings: "dashboard.settings"
};

export function DashboardBreadcrumbs({ locale }: { locale: string }) {
  const pathname = usePathname();
  const t = useTranslations();
  if (!pathname) return null;

  const segments = pathname.split("/").filter(Boolean);
  const localeIndex = segments.indexOf(locale);
  const dashboardIndex = segments.indexOf("dashboard");
  if (localeIndex === -1 || dashboardIndex === -1) return null;

  const afterDashboard = segments.slice(dashboardIndex + 1);
  if (afterDashboard.length === 0) return null;

  const items: { href: string; label: string }[] = [
    { href: `/${locale}/dashboard`, label: t("dashboard.dashboardLabel") }
  ];
  let href = `/${locale}/dashboard`;
  for (const segment of afterDashboard) {
    href += `/${segment}`;
    const labelKey = SEGMENT_LABELS[segment];
    items.push({ href, label: labelKey ? t(labelKey) : segment });
  }

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60 rtl:rotate-180" aria-hidden />}
            {i === items.length - 1 ? (
              <span className="font-semibold text-foreground" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-foreground transition-colors">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
