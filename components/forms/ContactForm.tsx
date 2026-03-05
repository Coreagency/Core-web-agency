"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { trackEvent } from "@/lib/analytics";
import { contactSchema, type ContactFormValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      projectType: "",
      budgetRange: "",
      timeline: "",
      goal: "",
      message: ""
    }
  });

  return (
    <form
      className="space-y-4"
      onSubmit={form.handleSubmit(async (values) => {
        setLoading(true);
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...values,
            locale,
            path: pathname
          })
        });
        setLoading(false);
        if (!response.ok) {
          toast.error(t("contactPage.error"));
          return;
        }
        trackEvent({
          eventName: "contact_form_completed",
          locale,
          path: pathname
        });
        form.reset();
        setStep(1);
        toast.success(t("contactPage.success"));
      })}
    >
      {step === 1 ? (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">{t("contactPage.name")}</Label>
              <Input id="contact-name" {...form.register("name")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">{t("contactPage.email")}</Label>
              <Input id="contact-email" type="email" {...form.register("email")} />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-phone">{t("contactPage.phone")}</Label>
              <Input id="contact-phone" {...form.register("phone")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-company">{t("contactPage.company")}</Label>
              <Input id="contact-company" {...form.register("company")} />
            </div>
          </div>
          <Button type="button" onClick={() => setStep(2)}>
            {t("common.next")}
          </Button>
        </>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="project-type">{t("contactPage.projectType")}</Label>
              <Input id="project-type" {...form.register("projectType")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget-range">{t("contactPage.budgetRange")}</Label>
              <Input id="budget-range" {...form.register("budgetRange")} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="timeline">{t("contactPage.timeline")}</Label>
            <Input id="timeline" {...form.register("timeline")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="goal">{t("contactPage.goal")}</Label>
            <Input id="goal" {...form.register("goal")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message">{t("contactPage.message")}</Label>
            <Textarea id="contact-message" {...form.register("message")} />
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setStep(1)}>
              {t("common.previous")}
            </Button>
            <Button disabled={loading}>{loading ? t("common.loading") : t("common.submit")}</Button>
          </div>
          <p className="text-xs text-muted-foreground">{t("contactPage.dataNote")}</p>
        </>
      )}
    </form>
  );
}
