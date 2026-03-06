"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Section } from "@/components/marketing/Section";
import { cn } from "@/lib/utils";

const templates = [
  {
    key: "studio",
    gradient: "from-amber-100 via-amber-50 to-white",
    accent: "text-amber-700",
    badge: "bg-amber-600 text-white",
    button: "bg-amber-700 text-white",
    frame: "border-amber-200/70",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    key: "clinic",
    gradient: "from-emerald-100 via-emerald-50 to-white",
    accent: "text-emerald-700",
    badge: "bg-emerald-600 text-white",
    button: "bg-emerald-700 text-white",
    frame: "border-emerald-200/70",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80"
  },
  {
    key: "storefront",
    gradient: "from-sky-100 via-sky-50 to-white",
    accent: "text-sky-700",
    badge: "bg-sky-600 text-white",
    button: "bg-sky-700 text-white",
    frame: "border-sky-200/70",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    key: "realestate",
    gradient: "from-slate-100 via-slate-50 to-white",
    accent: "text-slate-700",
    badge: "bg-slate-700 text-white",
    button: "bg-slate-800 text-white",
    frame: "border-slate-200/70",
    image:
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?auto=format&fit=crop&w=1200&q=80"
  }
] as const;

export function DemoShowcaseSection() {
  const t = useTranslations("demoShowcase");
  const locale = useLocale();
  const [brandName, setBrandName] = useState(t("defaultBrand"));

  return (
    <Section
      id="demo"
      variant="plain"
      className="bg-[radial-gradient(circle_at_top,_rgba(20,83,45,0.08)_0%,_transparent_55%)]"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl text-start">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {t("builderLabel")}
          </p>
          <h2 className="mt-3 text-section-title font-bold">{t("title")}</h2>
          <p className="mt-4 max-w-read text-lead leading-relaxed text-muted-foreground">
            {t("subtitle")}
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <label htmlFor="demo-brand" className="text-sm font-medium text-foreground">
              {t("brandLabel")}
            </label>
            <input
              id="demo-brand"
              value={brandName}
              onChange={(event) => setBrandName(event.target.value)}
              placeholder={t("brandPlaceholder")}
              className="h-11 max-w-sm rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <p className="text-xs text-muted-foreground">{t("brandHint")}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {["chipLayout", "chipPalette", "chipTypography", "chipCTA"].map((key) => (
            <span
              key={key}
              className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {t(key)}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {templates.map((template) => (
          <div
            key={template.key}
            className={cn(
              "group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:shadow-md",
              template.frame
            )}
          >
            <div className={cn("relative bg-gradient-to-br p-5", template.gradient)}>
              <div className="flex items-center justify-between">
                <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", template.badge)}>
                  {t(`templates.${template.key}.tag`)}
                </span>
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-white/70" aria-hidden />
                  <span className="h-2 w-2 rounded-full bg-white/40" aria-hidden />
                  <span className="h-2 w-2 rounded-full bg-white/30" aria-hidden />
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/70 bg-white/80 p-4 shadow-sm">
                <div className="relative mb-4 h-28 overflow-hidden rounded-lg border border-muted/50">
                  <Image
                    src={template.image}
                    alt={t(`templates.${template.key}.imageAlt`, { brand: brandName || t("defaultBrand") })}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <span>{t("navLabel")}</span>
                  <span className="h-5 w-16 rounded-full bg-muted/70" aria-hidden />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-muted/70" aria-hidden />
                  <div className="h-4 w-2/3 rounded bg-muted/60" aria-hidden />
                  <div className="h-3 w-5/6 rounded bg-muted/50" aria-hidden />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className={cn("h-7 w-20 rounded-full", template.button)} aria-hidden />
                  <span className="h-7 w-16 rounded-full border border-muted/60 bg-white" aria-hidden />
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  <div className="h-20 rounded-lg border border-muted/60 bg-white" aria-hidden />
                  <div className="h-20 rounded-lg border border-muted/60 bg-white" aria-hidden />
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6 text-start">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-subsection font-semibold">
                    {t(`templates.${template.key}.name`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(`templates.${template.key}.desc`, { brand: brandName || t("defaultBrand") })}
                  </p>
                </div>
                <span className={cn("text-xs font-semibold uppercase", template.accent)}>
                  {t("previewLabel")}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {t("sectionsLabel")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["hero", "services", "proof", "cta"].map((key) => (
                    <span
                      key={key}
                      className="rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {t(`sections.${key}`)}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {t("bestForLabel")}
                </p>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {t(`templates.${template.key}.bestFor`)}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={`/${locale}/demo?template=${template.key}`}
                  className={cn(
                    "inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide",
                    "border border-border bg-background text-foreground hover:bg-muted",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  )}
                >
                  {t("previewButton")}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        {t("footerNote")}
      </p>
    </Section>
  );
}
