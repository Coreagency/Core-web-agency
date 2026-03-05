"use client";

import { useTranslations } from "next-intl";
import { Store, Stethoscope, Building2, Rocket, UtensilsCrossed, GraduationCap } from "lucide-react";
import { Section } from "@/components/marketing/Section";
import { IndustryCard } from "@/components/marketing/IndustryCard";

const INDUSTRIES = [
  { slug: "retail", titleKey: "retailTitle" as const, descKey: "retailDesc" as const, icon: <Store className="h-5 w-5" /> },
  { slug: "clinics", titleKey: "clinicsTitle" as const, descKey: "clinicsDesc" as const, icon: <Stethoscope className="h-5 w-5" /> },
  { slug: "real-estate", titleKey: "realestateTitle" as const, descKey: "realestateDesc" as const, icon: <Building2 className="h-5 w-5" /> },
  { slug: "startups", titleKey: "startupsTitle" as const, descKey: "startupsDesc" as const, icon: <Rocket className="h-5 w-5" /> },
  { slug: "food-beverage", titleKey: "foodBeverageTitle" as const, descKey: "foodBeverageDesc" as const, icon: <UtensilsCrossed className="h-5 w-5" /> },
  { slug: "education", titleKey: "educationTitle" as const, descKey: "educationDesc" as const, icon: <GraduationCap className="h-5 w-5" /> },
];

export function IndustryPathsSection({ locale }: { locale: string }) {
  const t = useTranslations("industryFocus");
  const tCommon = useTranslations("common");

  return (
    <Section variant="plain">
      <h2 className="text-start text-section-title font-bold">{t("title")}</h2>
      <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">
        {t("subtitle")}
      </p>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map(({ slug, titleKey, descKey, icon }) => (
          <IndustryCard
            key={slug}
            href={`/${locale}/solutions/${slug}`}
            title={t(titleKey)}
            description={t(descKey)}
            icon={icon}
            learnMoreLabel={tCommon("learnMore")}
          />
        ))}
      </div>
    </Section>
  );
}
