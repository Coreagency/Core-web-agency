"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/marketing/Section";

const WHATSAPP_URL = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`
  : null;

export function FinalCtaSection({ locale }: { locale: string }) {
  const t = useTranslations("finalCta");

  return (
    <Section
      variant="plain"
      className="!bg-primary !py-20 md:!py-24 lg:!py-section-lg"
    >
      <div className="text-center">
        <h2 className="mx-auto max-w-read text-section-title font-bold text-primary-foreground">
          {t("title")}
        </h2>
        <p className="mx-auto mt-6 max-w-read text-lead leading-relaxed text-primary-foreground/90">
          {t("description")}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="rounded-lg bg-primary-foreground text-primary hover:bg-primary-foreground/90 focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <Link href={`/${locale}/contact`}>{t("cta")}</Link>
          </Button>
          {WHATSAPP_URL && (
            <Button asChild size="lg" variant="secondary" className="rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                {t("whatsapp")}
              </a>
            </Button>
          )}
          <Button asChild size="lg" variant="secondary" className="rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Link href={`/${locale}/book`}>{t("bookCall")}</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
