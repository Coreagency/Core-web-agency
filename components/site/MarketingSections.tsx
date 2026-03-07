import Link from "next/link";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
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

export function PricingSection({ locale, variant = "default" }: { locale: string; variant?: "default" | "page" }) {
  const t = useTranslations();
  const tPage = useTranslations("pricingPage");
  const plans = ["starter", "growth", "scale"] as const;
  const popularPlan = "growth";

  return (
    <section className={cn("container py-14 md:py-20 lg:py-section-lg", variant === "page" && "pt-4 md:pt-6")}>
      {variant === "page" && (
        <p className="mb-12 max-w-2xl text-base leading-relaxed text-muted-foreground">{tPage("intro")}</p>
      )}
      {variant === "default" && (
        <h2 className="text-section-title font-bold">{t("sections.pricingTitle")}</h2>
      )}
      <div className={cn("grid gap-8 grid-cols-1 lg:grid-cols-3", variant === "default" ? "mt-10" : "")}>
        {plans.map((plan) => {
          const featuresStr = t(`marketing.pricingItems.${plan}.features`);
          const features = featuresStr?.split("|").filter(Boolean) ?? [];
          const isPopular = plan === popularPlan;

          return (
            <Card
              key={plan}
              className={cn(
                "relative flex flex-col transition-all duration-300 hover:shadow-lg",
                "rounded-2xl border-2 shadow-md overflow-visible",
                isPopular
                  ? "border-primary bg-primary/5 shadow-xl ring-2 ring-primary/20"
                  : "border-border hover:border-primary/30"
              )}
            >
              {isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
                  {t("marketing.mostPopular")}
                </span>
              )}
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold tracking-tight text-foreground">
                  {t(`marketing.pricingItems.${plan}.name`)}
                </CardTitle>
                <div className="mt-3">
                  <span className="text-sm font-medium text-muted-foreground">{t("pricingPage.from")}</span>
                  <span className="block text-3xl font-bold tracking-tight text-foreground">{t(`marketing.pricingItems.${plan}.price`)}</span>
                </div>
                <CardDescription className="mt-3 text-sm leading-relaxed">{t(`marketing.pricingItems.${plan}.desc`)}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-6 pt-0">
                {features.length > 0 && (
                  <ul className="space-y-3 text-sm text-foreground/90">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 shrink-0 rounded-full bg-primary/15 p-0.5" aria-hidden>
                          <Check className="size-3.5 text-primary" strokeWidth={2.5} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <Button
                  asChild
                  size="lg"
                  className={cn(
                    "mt-auto w-full rounded-xl font-semibold transition-all",
                    isPopular
                      ? "bg-primary text-primary-foreground shadow-md hover:bg-primary/90 hover:shadow-lg"
                      : "border-2"
                  )}
                  variant={isPopular ? "default" : "outline"}
                >
                  <Link href={`/${locale}/contact?plan=${plan}`}>{t("common.bookCall")}</Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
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
