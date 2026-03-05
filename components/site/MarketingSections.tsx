import Link from "next/link";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Service, Testimonial } from "@/lib/supabase/types";

export function SocialProof() {
  const t = useTranslations();
  const names = [
    t("marketing.socialProofBrands.b1"),
    t("marketing.socialProofBrands.b2"),
    t("marketing.socialProofBrands.b3"),
    t("marketing.socialProofBrands.b4")
  ];
  return (
    <section className="container py-8">
      <p className="mb-4 text-center text-sm text-muted-foreground">{t("sections.socialProofTitle")}</p>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
        {names.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </section>
  );
}

export function ServicesSection({ services }: { services: Service[] }) {
  const t = useTranslations();
  const fallback = [
    { title: t("marketing.serviceItems.strategyTitle"), description: t("marketing.serviceItems.strategyDesc") },
    { title: t("marketing.serviceItems.designTitle"), description: t("marketing.serviceItems.designDesc") },
    { title: t("marketing.serviceItems.engineeringTitle"), description: t("marketing.serviceItems.engineeringDesc") },
    { title: t("marketing.serviceItems.growthTitle"), description: t("marketing.serviceItems.growthDesc") }
  ];
  const source = services.length
    ? services.map((item) => ({ title: item.title, description: item.description }))
    : fallback;

  return (
    <section className="container pb-20 md:pb-24 lg:pb-section-lg">
      <h2 className="text-section-title font-bold">{t("sections.servicesTitle")}</h2>
      <ul className="mt-10 space-y-6">
        {source.map((item) => (
          <li key={item.title} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
            <h3 className="text-subsection font-semibold">{item.title}</h3>
            <p className="mt-1 max-w-read leading-relaxed text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PricingSection() {
  const t = useTranslations();
  const plans = ["starter", "growth", "scale"] as const;
  return (
    <section className="container py-20 md:py-24 lg:py-section-lg">
      <h2 className="text-section-title font-bold">{t("sections.pricingTitle")}</h2>
      <ul className="mt-10 space-y-6">
        {plans.map((plan) => (
          <li key={plan} className="flex flex-col gap-2 border-b border-border pb-6 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-subsection font-semibold">{t(`marketing.pricingItems.${plan}.name`)} — {t(`marketing.pricingItems.${plan}.price`)}</p>
              <p className="mt-1 max-w-read text-sm leading-relaxed text-muted-foreground">{t(`marketing.pricingItems.${plan}.desc`)}</p>
            </div>
            <Button variant="outline" size="sm" className="w-fit shrink-0">{t("common.learnMore")}</Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const t = useTranslations();
  const fallback = [
    {
      name: t("marketing.fallbackTestimonials.t1.name"),
      role: t("marketing.fallbackTestimonials.t1.role"),
      company: t("marketing.fallbackTestimonials.t1.company"),
      quote: t("marketing.fallbackTestimonials.t1.quote")
    },
    {
      name: t("marketing.fallbackTestimonials.t2.name"),
      role: t("marketing.fallbackTestimonials.t2.role"),
      company: t("marketing.fallbackTestimonials.t2.company"),
      quote: t("marketing.fallbackTestimonials.t2.quote")
    }
  ];
  const source = testimonials.length ? testimonials : (fallback as Testimonial[]);

  return (
    <section className="container py-16">
      <h2 className="text-section-title font-bold">{t("sections.testimonialsTitle")}</h2>
      <ul className="mt-10 space-y-6">
        {source.map((item) => (
          <li key={`${item.name}-${item.company}`} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
            <p className="max-w-read leading-relaxed text-muted-foreground">&ldquo;{item.quote}&rdquo;</p>
            <p className="mt-2 font-medium">{item.name}</p>
            <p className="text-sm text-muted-foreground">{item.role} — {item.company}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FaqSection() {
  const t = useTranslations();
  const keys = ["q1", "q2", "q3"] as const;
  return (
    <section className="container py-16">
      <h2 className="text-section-title font-bold">{t("sections.faqTitle")}</h2>
      <dl className="mt-10 space-y-6">
        {keys.map((key) => (
          <div key={key} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
            <dt className="text-subsection font-semibold">{t(`marketing.faqItems.${key}.q`)}</dt>
            <dd className="mt-2 max-w-read leading-relaxed text-muted-foreground">{t(`marketing.faqItems.${key}.a`)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function CtaSection({ locale }: { locale: string }) {
  const t = useTranslations();
  return (
    <section className="container py-16">
      <Card className="overflow-hidden bg-primary text-primary-foreground">
        <CardHeader>
          <CardTitle className="text-section-title font-bold">{t("sections.ctaTitle")}</CardTitle>
          <CardDescription className="text-primary-foreground/90">{t("sections.ctaDescription")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="secondary">
            <Link href={`/${locale}/contact`}>{t("sections.ctaButton")}</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
