"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/marketing/Section";
import { cn } from "@/lib/utils";

const FAQ_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

export function FaqSection() {
  const t = useTranslations("sections");
  const tFaq = useTranslations("marketing");
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <Section variant="tint">
      <h2 className="text-start text-section-title font-bold">{t("faqTitle")}</h2>
      <dl className="mt-14 space-y-0">
        {FAQ_KEYS.map((key) => {
          const isOpen = openKey === key;
          return (
            <div
              key={key}
              className="border-b border-border text-start last:border-b-0"
            >
              <dt>
                <button
                  type="button"
                  onClick={() => setOpenKey(isOpen ? null : key)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-start font-semibold text-foreground hover:text-primary"
                  aria-expanded={isOpen}
                >
                  <span className="text-subsection">{tFaq(`faqItems.${key}.q`)}</span>
                  <ChevronDown
                    className={cn("h-5 w-5 shrink-0 transition-transform rtl:rotate-180", isOpen && "rotate-180")}
                    aria-hidden
                  />
                </button>
              </dt>
              <dd
                className={cn(
                  "overflow-hidden text-sm leading-relaxed text-muted-foreground transition-all",
                  isOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <p className="pb-5 pt-0 max-w-read">{tFaq(`faqItems.${key}.a`)}</p>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
