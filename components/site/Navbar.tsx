import Link from "next/link";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { TrackedLink } from "@/components/site/TrackedLink";
import { MobileNav } from "@/components/site/MobileNav";
import { SolutionsNavDropdown } from "@/components/site/SolutionsNavDropdown";
import { Button } from "@/components/ui/button";

export function Navbar({ locale }: { locale: string }) {
  const t = useTranslations();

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

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href={`/${locale}`} className="font-bold">
          {t("common.brand")}
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label={t("nav.mainNav")}>
          <Link href={`/${locale}`} className="rounded-md text-sm text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            {t("nav.home")}
          </Link>
          <SolutionsNavDropdown locale={locale} />
          {navItems.slice(2).map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md text-sm text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex md:items-center md:gap-4">
            <span className="shrink-0">
              <LanguageSwitcher />
            </span>
            <Button asChild size="sm" variant="outline" className="shrink-0">
              <TrackedLink href={`/${locale}/book`} locale={locale} eventName="navbar_book_call_click">
                {t("common.bookCall")}
              </TrackedLink>
            </Button>
            <Button asChild size="sm" className="shrink-0">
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
