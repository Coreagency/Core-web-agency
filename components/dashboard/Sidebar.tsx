"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Workflow,
  BarChart3,
  MailCheck,
  UserCog,
  FileOutput,
  PanelLeftClose,
  PanelLeft
} from "lucide-react";
import { useState, useEffect } from "react";

export function Sidebar({ locale }: { locale: string }) {
  const t = useTranslations("dashboard");
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("dashboard-sidebar-collapsed") : null;
    if (stored === "true") setCollapsed(true);
  }, []);

  const setCollapsedAndStore = (value: boolean) => {
    setCollapsed(value);
    if (typeof window !== "undefined") localStorage.setItem("dashboard-sidebar-collapsed", String(value));
  };

  const links = [
    { href: `/${locale}/dashboard`, label: t("overviewTitle"), icon: LayoutDashboard, match: "exact" },
    { href: `/${locale}/dashboard/leads`, label: t("leads"), icon: Users, match: "segment" },
    { href: `/${locale}/dashboard/pipeline`, label: t("pipeline"), icon: Workflow, match: "segment" },
    { href: `/${locale}/dashboard/follow-ups`, label: t("followUps"), icon: MailCheck, match: "segment" },
    { href: `/${locale}/dashboard/team`, label: t("team"), icon: UserCog, match: "segment" },
    { href: `/${locale}/dashboard/analytics`, label: t("analytics"), icon: BarChart3, match: "segment" },
    { href: `/${locale}/dashboard/report`, label: t("report"), icon: FileOutput, match: "segment" },
    { href: `/${locale}/dashboard/content`, label: t("content"), icon: FileText, match: "segment" },
    { href: `/${locale}/dashboard/settings`, label: t("settings"), icon: Settings, match: "segment" }
  ];

  const isActive = (item: (typeof links)[0]) => {
    if (!pathname) return false;
    if (item.match === "exact") return pathname === item.href || pathname === item.href + "/";
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  return (
    <aside
      className={`flex shrink-0 flex-col border-b border-border/60 bg-card md:border-b-0 md:border-e md:min-h-[calc(100vh-4.5rem)] ${
        collapsed ? "md:w-16 md:px-2 md:py-4" : "w-full p-4 md:w-64 md:py-6 md:px-4"
      }`}
    >
      <nav className="grid gap-0.5" aria-label={t("sidebarNav")}>
        {links.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              } ${collapsed ? "justify-center px-2" : ""}`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="h-[1.125rem] w-[1.125rem] shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
      <button
        type="button"
        onClick={() => setCollapsedAndStore(!collapsed)}
        className="mt-6 hidden items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted/70 hover:text-foreground md:flex transition-colors"
        aria-label={collapsed ? t("expandSidebar") : t("collapseSidebar")}
      >
        {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        {!collapsed && <span>{t("collapseSidebar")}</span>}
      </button>
    </aside>
  );
}
