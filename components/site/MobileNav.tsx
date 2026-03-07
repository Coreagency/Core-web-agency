"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";

import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { TrackedLink } from "@/components/site/TrackedLink";
import { Button } from "@/components/ui/button";

type MobileNavProps = {
  locale: string;
  navItems: { href: string; label: string }[];
  solutionLinks?: { href: string; label: string }[];
};

export function MobileNav({ locale, navItems, solutionLinks = [] }: MobileNavProps) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2 md:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={t("nav.menu")}
        onClick={() => setOpen(true)}
        className="h-9 w-9 rounded-lg"
      >
        <Menu className="h-5 w-5" />
      </Button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            aria-hidden
            onClick={() => setOpen(false)}
          />
          <div
            className="fixed inset-y-0 end-0 z-50 w-full max-w-sm border-s bg-background shadow-sm"
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.menu")}
          >
            <div className="flex h-16 items-center justify-between border-b px-4">
              <span className="font-semibold">{t("common.brand")}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t("nav.closeMenu")}
                onClick={() => setOpen(false)}
                className="h-9 w-9 rounded-lg"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
              {solutionLinks.length > 0 && (
                <>
                  <p className="mt-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t("nav.solutions")}
                  </p>
                  {solutionLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded px-3 py-2.5 text-sm text-foreground hover:bg-muted ms-2"
                    >
                      {item.label}
                    </Link>
                  ))}
                </>
              )}
              <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                <div className="px-2">
                  <LanguageSwitcher />
                </div>
                <Button asChild variant="outline" className="w-full justify-center">
                  <TrackedLink href={`/${locale}/book`} locale={locale} eventName="navbar_book_call_click" onClick={() => setOpen(false)}>
                    {t("common.bookCall")}
                  </TrackedLink>
                </Button>
                <Button asChild className="w-full justify-center rounded-xl font-semibold">
                  <Link href={`/${locale}/auth`} onClick={() => setOpen(false)}>
                    {t("nav.auth")}
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
