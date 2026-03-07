"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { TrackedLink } from "@/components/site/TrackedLink";
import { MobileNav } from "@/components/site/MobileNav";
import { SolutionsNavDropdown } from "@/components/site/SolutionsNavDropdown";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar({ locale }: { locale: string }) {
  const t = useTranslations();
  const pathname = usePathname();

  const navItems = [
    { href: `/${locale}`, label: t("nav.home") },
    { href: `/${locale}/services`, label: t("nav.services") },
    { href: `/${locale}/pricing`, label: t("nav.pricing") },
    { href: `/${locale}/case-studies`, label: t("nav.caseStudies") },
    { href: `/${locale}/book`, label: t("nav.book") },
    { href: `/${locale}/contact`, label: t("nav.contact") }
  ];

  const solutionLinks = [
    { href: `/${locale}/solutions/retail`, label: t("industryFocus.retailTitle") },
    { href: `/${locale}/solutions/clinics`, label: t("industryFocus.clinicsTitle") },
    { href: `/${locale}/solutions/real-estate`, label: t("industryFocus.realestateTitle") },
    { href: `/${locale}/solutions/startups`, label: t("industryFocus.startupsTitle") },
    { href: `/${locale}/solutions/food-beverage`, label: t("industryFocus.foodBeverageTitle") },
    { href: `/${locale}/solutions/education`, label: t("industryFocus.educationTitle") },
  ];

  const isActive = (href: string) => {
    const path = href.replace(`/${locale}`, "") || "/";
    const current = pathname.replace(`/${locale}`, "") || "/";
    if (path === "/") return current === "/";
    return current.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 shadow-sm backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href={`/${locale}`}
          className="text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          {t("common.brand")}
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label={t("nav.mainNav")}>
          <Link
            href={`/${locale}`}
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive(`/${locale}`)
                ? "text-foreground"
                : "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            )}
          >
            {t("nav.home")}
          </Link>
          <SolutionsNavDropdown locale={locale} />
          {navItems.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex md:items-center md:gap-3">
            <span className="shrink-0">
              <LanguageSwitcher />
            </span>
            <Button asChild size="sm" variant="outline" className="shrink-0 rounded-xl font-semibold">
              <TrackedLink href={`/${locale}/book`} locale={locale} eventName="navbar_book_call_click">
                {t("common.bookCall")}
              </TrackedLink>
            </Button>
            <Button asChild size="sm" className="shrink-0 rounded-xl font-semibold">
              <TrackedLink href={`/${locale}/auth`} locale={locale} eventName="navbar_auth_click">
                {t("nav.auth")}
              </TrackedLink>
            </Button>
          </div>
          <MobileNav locale={locale} navItems={navItems} solutionLinks={solutionLinks} />
        </div>
      </div>
    </header>
  );
}
