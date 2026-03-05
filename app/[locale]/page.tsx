import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import { getCaseStudies, getTestimonials } from "@/lib/data";
import { setRequestLocale } from "next-intl/server";
import { SiteShell } from "@/components/site/SiteShell";
import { HeroSection } from "@/components/marketing/HeroSection";
import { IndustryPathsSection } from "@/components/marketing/IndustryPathsSection";
import { FeaturedWorkSection } from "@/components/marketing/FeaturedWorkSection";
import { ProcessTimelineSection } from "@/components/marketing/ProcessTimelineSection";

const HomeTestimonialsSection = dynamic(
  () => import("@/components/marketing/HomeTestimonialsSection").then((m) => ({ default: m.HomeTestimonialsSection })),
  { loading: () => <div className="min-h-[280px]" aria-hidden /> }
);

const FaqSection = dynamic(
  () => import("@/components/marketing/FaqSection").then((m) => ({ default: m.FaqSection })),
  { loading: () => <div className="min-h-[320px]" aria-hidden /> }
);

const FinalCtaSection = dynamic(
  () => import("@/components/marketing/FinalCtaSection").then((m) => ({ default: m.FinalCtaSection })),
  { loading: () => <div className="min-h-[200px]" aria-hidden /> }
);

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description") },
    twitter: { title: t("title"), description: t("description") }
  };
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [caseStudies, testimonials] = await Promise.all([
    getCaseStudies({ publishedOnly: true }),
    getTestimonials()
  ]);

  return (
    <SiteShell locale={locale}>
      <HeroSection locale={locale} />
      <IndustryPathsSection locale={locale} />
      <FeaturedWorkSection caseStudies={caseStudies} locale={locale} />
      <ProcessTimelineSection />
      <HomeTestimonialsSection testimonials={testimonials} />
      <FaqSection />
      <FinalCtaSection locale={locale} />
    </SiteShell>
  );
}
