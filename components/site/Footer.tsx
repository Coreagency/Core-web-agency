import Link from "next/link";
import { useTranslations } from "next-intl";

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations();
  const linkPrefix = `/${locale}`;
  const navLinks = [
    { href: `${linkPrefix}/services`, label: t("footer.services") },
    { href: `${linkPrefix}/pricing`, label: t("footer.pricing") },
    { href: `${linkPrefix}/case-studies`, label: t("footer.caseStudies") },
    { href: `${linkPrefix}/contact`, label: t("footer.contact") },
    { href: `${linkPrefix}/book`, label: t("footer.book") }
  ];
  const solutionLinks = [
    { href: `${linkPrefix}/solutions/retail`, label: t("industryFocus.retailTitle") },
    { href: `${linkPrefix}/solutions/clinics`, label: t("industryFocus.clinicsTitle") },
    { href: `${linkPrefix}/solutions/real-estate`, label: t("industryFocus.realestateTitle") },
    { href: `${linkPrefix}/solutions/startups`, label: t("industryFocus.startupsTitle") },
    { href: `${linkPrefix}/solutions/food-beverage`, label: t("industryFocus.foodBeverageTitle") },
    { href: `${linkPrefix}/solutions/education`, label: t("industryFocus.educationTitle") },
  ];
  return (
    <footer className="border-t border-border/60 py-14 md:py-16">
      <div className="container grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-sm font-medium">{t("common.brand")}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("footer.subtitle")}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {new Date().getFullYear()} {t("footer.rights")}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{t("nav.solutions")}</p>
          <ul className="mt-3 flex flex-col gap-1 text-sm">
            {solutionLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{t("footer.links")}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-4 text-sm text-muted-foreground">
            <Link href={`${linkPrefix}/privacy`} className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("footer.privacy")}</Link>
            <Link href={`${linkPrefix}/terms`} className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">{t("footer.terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
