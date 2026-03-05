"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Section } from "@/components/marketing/Section";
import type { Testimonial } from "@/lib/supabase/types";
import { User } from "lucide-react";

export function HomeTestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const t = useTranslations();
  const fallback: Testimonial[] = [
    {
      id: "fallback-1",
      name: t("marketing.fallbackTestimonials.t1.name"),
      role: t("marketing.fallbackTestimonials.t1.role"),
      company: t("marketing.fallbackTestimonials.t1.company"),
      quote: t("marketing.fallbackTestimonials.t1.quote"),
      avatar_url: null,
      created_at: ""
    },
    {
      id: "fallback-2",
      name: t("marketing.fallbackTestimonials.t2.name"),
      role: t("marketing.fallbackTestimonials.t2.role"),
      company: t("marketing.fallbackTestimonials.t2.company"),
      quote: t("marketing.fallbackTestimonials.t2.quote"),
      avatar_url: null,
      created_at: ""
    }
  ];
  const source = testimonials.length > 0 ? testimonials : fallback;
  const display = source.slice(0, 3);

  return (
    <Section variant="tint">
      <h2 className="text-start text-section-title font-bold">{t("sections.testimonialsTitle")}</h2>
      <p className="mt-2 max-w-read text-muted-foreground">
        {t("sections.testimonialsSubtitle")}
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {display.map((item) => (
          <li
            key={item.id}
            className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              &ldquo;{item.quote}&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-3">
              {item.avatar_url ? (
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted">
                  <Image
                    src={item.avatar_url}
                    alt=""
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden>
                  <User className="h-5 w-5" />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.role} — {item.company}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
