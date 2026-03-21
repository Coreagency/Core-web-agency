"use client";

import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { ChevronDown, Globe, Monitor, Smartphone, RotateCcw, ChevronsDownUp, ChevronsUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const TEMPLATE_DATA = {
  studio: {
    gradient: "from-amber-100 via-amber-50 to-white",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    aboutImage:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=80"
  },
  clinic: {
    gradient: "from-emerald-100 via-emerald-50 to-white",
    heroImage:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1600&q=80",
    aboutImage:
      "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1400&q=80"
  },
  storefront: {
    gradient: "from-sky-100 via-sky-50 to-white",
    heroImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
    aboutImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80"
  },
  realestate: {
    gradient: "from-slate-100 via-slate-50 to-white",
    heroImage:
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?auto=format&fit=crop&w=1600&q=80",
    aboutImage:
      "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=1400&q=80"
  }
} as const;

const PALETTES = {
  amber: {
    accent: "text-amber-700",
    button: "bg-amber-700 text-white",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    softBg: "bg-amber-50",
    softBorder: "border-amber-200/70",
    highlight: "bg-amber-100/60",
    heroBg: "bg-amber-100/60"
  },
  emerald: {
    accent: "text-emerald-700",
    button: "bg-emerald-700 text-white",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    softBg: "bg-emerald-50",
    softBorder: "border-emerald-200/70",
    highlight: "bg-emerald-100/60",
    heroBg: "bg-emerald-100/60"
  },
  sky: {
    accent: "text-sky-700",
    button: "bg-sky-700 text-white",
    badge: "bg-sky-100 text-sky-800 border-sky-200",
    softBg: "bg-sky-50",
    softBorder: "border-sky-200/70",
    highlight: "bg-sky-100/60",
    heroBg: "bg-sky-100/60"
  },
  slate: {
    accent: "text-slate-700",
    button: "bg-slate-800 text-white",
    badge: "bg-slate-100 text-slate-800 border-slate-200",
    softBg: "bg-slate-50",
    softBorder: "border-slate-200/70",
    highlight: "bg-slate-100/60",
    heroBg: "bg-slate-100/60"
  },
  pink: {
    accent: "text-pink-700",
    button: "bg-pink-600 text-white",
    badge: "bg-pink-100 text-pink-800 border-pink-200",
    softBg: "bg-pink-50",
    softBorder: "border-pink-200/70",
    highlight: "bg-pink-100/60",
    heroBg: "bg-pink-100/60"
  },
  purple: {
    accent: "text-purple-700",
    button: "bg-purple-700 text-white",
    badge: "bg-purple-100 text-purple-800 border-purple-200",
    softBg: "bg-purple-50",
    softBorder: "border-purple-200/70",
    highlight: "bg-purple-100/60",
    heroBg: "bg-purple-100/60"
  }
} as const;

type TemplateKey = keyof typeof TEMPLATE_DATA;
type PaletteKey = keyof typeof PALETTES;

const PALETTE_SWATCHES: { key: PaletteKey; color: string; labelKey: string }[] = [
  { key: "emerald", color: "#059669", labelKey: "palettes.emerald" },
  { key: "amber", color: "#b45309", labelKey: "palettes.amber" },
  { key: "sky", color: "#0284c7", labelKey: "palettes.sky" },
  { key: "slate", color: "#475569", labelKey: "palettes.slate" },
  { key: "pink", color: "#db2777", labelKey: "palettes.pink" },
  { key: "purple", color: "#7c3aed", labelKey: "palettes.purple" }
];

export function DemoBuilderPage({ locale }: { locale: string }) {
  const t = useTranslations("demoBuilder");
  const searchParams = useSearchParams();
  const templateParam = (searchParams.get("template") || "studio") as TemplateKey;
  const [activePage, setActivePage] = useState("home");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    hero: true,
    about: false,
    services: false,
    testimonials: false,
    faq: false,
    contact: false
  });
  const [brand, setBrand] = useState(t("defaultBrand"));
  const [industry, setIndustry] = useState("retail");
  const [tone, setTone] = useState("confident");
  const [palette, setPalette] = useState<PaletteKey>("emerald");

  const template = useMemo(() => {
    return TEMPLATE_DATA[templateParam] ?? TEMPLATE_DATA.studio;
  }, [templateParam]);

  const paletteStyles = PALETTES[palette] ?? PALETTES.emerald;

  const [heroHeadline, setHeroHeadline] = useState(
    t(`industries.${industry}.headline`, { brand })
  );
  const [heroSubhead, setHeroSubhead] = useState(
    t(`industries.${industry}.subhead`)
  );
  const [heroPrimary, setHeroPrimary] = useState(t("ctaPrimary"));
  const [heroSecondary, setHeroSecondary] = useState(t("ctaSecondary"));
  const [aboutTitle, setAboutTitle] = useState(t("defaults.aboutTitle"));
  const [aboutBody, setAboutBody] = useState(() => t("defaults.aboutBody", { brand: t("defaultBrand") }));
  const [services, setServices] = useState(() => getIndustryServices(t, industry));
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("09:00");
  const [selectedOption, setSelectedOption] = useState("");
  const [checkedOptions, setCheckedOptions] = useState<string[]>([]);
  const [sliderValue, setSliderValue] = useState(2);
  const [inputValue, setInputValue] = useState("");
  const [testimonials, setTestimonials] = useState([
    {
      name: t("defaults.testimonials.0.name"),
      role: t("defaults.testimonials.0.role"),
      quote: t("defaults.testimonials.0.quote")
    },
    {
      name: t("defaults.testimonials.1.name"),
      role: t("defaults.testimonials.1.role"),
      quote: t("defaults.testimonials.1.quote")
    }
  ]);
  const [faqs, setFaqs] = useState([
    { q: t("defaults.faq.0.q"), a: t("defaults.faq.0.a") },
    { q: t("defaults.faq.1.q"), a: t("defaults.faq.1.a") },
    { q: t("defaults.faq.2.q"), a: t("defaults.faq.2.a") }
  ]);
  const [contactTitle, setContactTitle] = useState(t("defaults.contact.title"));
  const [contactBody, setContactBody] = useState(t("defaults.contact.body"));
  const [contactButton, setContactButton] = useState(t("ctaPrimary"));

  useEffect(() => {
    setHeroHeadline(t(`industries.${industry}.headline`, { brand }));
    setHeroSubhead(t(`industries.${industry}.subhead`));
    setServices(getIndustryServices(t, industry));
    setActiveServiceIndex(0);
  }, [industry, brand, t]);

  const toneLine = t(`tones.${tone}`);
  const previewBrand = brand || t("defaultBrand");

  const pages = [
    { key: "home", label: t("pages.home") },
    { key: "about", label: t("pages.about") },
    { key: "services", label: t("pages.services") },
    { key: "contact", label: t("pages.contact") }
  ];

  const widgetConfig = useMemo(() => getServiceWidgetConfig(t, industry, activeServiceIndex), [t, industry, activeServiceIndex]);
  const mockItems = useMemo(
    () =>
      getServiceMockItems({
        industry,
        index: activeServiceIndex,
        selectedOption,
        optionsList: widgetConfig.options,
        inputValue,
        sliderValue,
        checkedOptions,
        bookingDate,
        bookingTime
      }),
    [
      industry,
      activeServiceIndex,
      selectedOption,
      widgetConfig.options,
      inputValue,
      sliderValue,
      checkedOptions,
      bookingDate,
      bookingTime
    ]
  );

  useEffect(() => {
    setSelectedOption(widgetConfig.options?.[0] ?? "");
    setCheckedOptions([]);
    setSliderValue(widgetConfig.slider?.defaultValue ?? 2);
    setInputValue("");
    setBookingDate("");
    setBookingTime(widgetConfig.times?.[0] ?? "09:00");
  }, [widgetConfig]);

  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const expandAllSections = () =>
    setOpenSections({ hero: true, about: true, services: true, testimonials: true, faq: true, contact: true });
  const collapseAllSections = () =>
    setOpenSections({ hero: false, about: false, services: false, testimonials: false, faq: false, contact: false });

  const resetAll = () => {
    setBrand(t("defaultBrand"));
    setIndustry("retail");
    setTone("confident");
    setPalette("emerald");
    setHeroPrimary(t("ctaPrimary"));
    setHeroSecondary(t("ctaSecondary"));
    setAboutTitle(t("defaults.aboutTitle"));
    setAboutBody(t("defaults.aboutBody", { brand }));
    setServices(getIndustryServices(t, "retail"));
    setActiveServiceIndex(0);
    setBookingDate("");
    setBookingTime("09:00");
    setSelectedOption("");
    setCheckedOptions([]);
    setSliderValue(2);
    setInputValue("");
    setTestimonials([
      { name: t("defaults.testimonials.0.name"), role: t("defaults.testimonials.0.role"), quote: t("defaults.testimonials.0.quote") },
      { name: t("defaults.testimonials.1.name"), role: t("defaults.testimonials.1.role"), quote: t("defaults.testimonials.1.quote") }
    ]);
    setFaqs([
      { q: t("defaults.faq.0.q"), a: t("defaults.faq.0.a") },
      { q: t("defaults.faq.1.q"), a: t("defaults.faq.1.a") },
      { q: t("defaults.faq.2.q"), a: t("defaults.faq.2.a") }
    ]);
    setContactTitle(t("defaults.contact.title"));
    setContactBody(t("defaults.contact.body"));
    setContactButton(t("ctaPrimary"));
    setActivePage("home");
    setOpenSections({ hero: true, about: false, services: false, testimonials: false, faq: false, contact: false });
  };

  return (
    <div className="container py-12 md:py-16 bg-gradient-to-b from-muted/40 via-muted/15 to-transparent">
      <div className="grid gap-12 lg:gap-16 lg:grid-cols-[minmax(0,360px)_1fr]">
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t("label")}
            </p>
            <h1 className="mt-3 text-display font-bold tracking-tight">{t("title")}</h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("subtitle")}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={resetAll} className="gap-1.5">
                <RotateCcw className="h-4 w-4" />
                {t("actions.resetAll")}
              </Button>
              <Button variant="ghost" size="sm" onClick={expandAllSections} className="gap-1.5">
                <ChevronsDownUp className="h-4 w-4" />
                {t("actions.expandAll")}
              </Button>
              <Button variant="ghost" size="sm" onClick={collapseAllSections} className="gap-1.5">
                <ChevronsUpDown className="h-4 w-4" />
                {t("actions.collapseAll")}
              </Button>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border bg-background p-5 shadow-sm">
            <div className="space-y-2">
              <Label htmlFor="builder-brand">{t("brandLabel")}</Label>
              <Input
                id="builder-brand"
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
                placeholder={t("brandPlaceholder")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="builder-industry">{t("industryLabel")}</Label>
              <select
                id="builder-industry"
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
                className="h-10 w-full rounded-lg border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="retail">{t("industries.retail.label")}</option>
                <option value="clinic">{t("industries.clinic.label")}</option>
                <option value="realestate">{t("industries.realestate.label")}</option>
                <option value="restaurant">{t("industries.restaurant.label")}</option>
                <option value="education">{t("industries.education.label")}</option>
                <option value="startup">{t("industries.startup.label")}</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="builder-tone">{t("toneLabel")}</Label>
              <select
                id="builder-tone"
                value={tone}
                onChange={(event) => setTone(event.target.value)}
                className="h-10 w-full rounded-lg border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="confident">{t("tones.confidentLabel")}</option>
                <option value="friendly">{t("tones.friendlyLabel")}</option>
                <option value="premium">{t("tones.premiumLabel")}</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>{t("paletteLabel")}</Label>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t("paletteLabel")}>
                {PALETTE_SWATCHES.map(({ key, color, labelKey }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPalette(key)}
                    title={t(labelKey)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg border-2 transition-all hover:scale-105",
                      palette === key
                        ? "border-foreground ring-2 ring-ring ring-offset-2 ring-offset-background"
                        : "border-border hover:border-muted-foreground/50"
                    )}
                  >
                    <span
                      className="h-5 w-5 rounded-md"
                      style={{ backgroundColor: color }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("hero")}
              className="flex w-full items-center justify-between p-5 text-start hover:bg-muted/30 transition-colors"
              aria-expanded={openSections.hero}
            >
              <h2 className="text-base font-semibold tracking-tight">{t("editorSections.hero")}</h2>
              <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", openSections.hero && "rotate-180")} />
            </button>
            {openSections.hero && (
            <div className="space-y-4 border-t px-5 pb-5 pt-2">
            <div className="space-y-2">
              <Label htmlFor="hero-headline">{t("fields.heroHeadline")}</Label>
              <Input
                id="hero-headline"
                value={heroHeadline}
                onChange={(event) => setHeroHeadline(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hero-subhead">{t("fields.heroSubhead")}</Label>
              <Textarea
                id="hero-subhead"
                value={heroSubhead}
                onChange={(event) => setHeroSubhead(event.target.value)}
              />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hero-primary">{t("fields.heroPrimary")}</Label>
                <Input
                  id="hero-primary"
                  value={heroPrimary}
                  onChange={(event) => setHeroPrimary(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hero-secondary">{t("fields.heroSecondary")}</Label>
                <Input
                  id="hero-secondary"
                  value={heroSecondary}
                  onChange={(event) => setHeroSecondary(event.target.value)}
                />
              </div>
            </div>
            </div>
            )}
          </div>

          <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("about")}
              className="flex w-full items-center justify-between p-5 text-start hover:bg-muted/30 transition-colors"
              aria-expanded={openSections.about}
            >
              <h2 className="text-base font-semibold tracking-tight">{t("editorSections.about")}</h2>
              <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", openSections.about && "rotate-180")} />
            </button>
            {openSections.about && (
            <div className="space-y-4 border-t px-5 pb-5 pt-2">
            <div className="space-y-2">
              <Label htmlFor="about-title">{t("fields.aboutTitle")}</Label>
              <Input
                id="about-title"
                value={aboutTitle}
                onChange={(event) => setAboutTitle(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="about-body">{t("fields.aboutBody")}</Label>
              <Textarea
                id="about-body"
                value={aboutBody}
                onChange={(event) => setAboutBody(event.target.value)}
              />
            </div>
            </div>
            )}
          </div>

          <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("services")}
              className="flex w-full items-center justify-between p-5 text-start hover:bg-muted/30 transition-colors"
              aria-expanded={openSections.services}
            >
              <h2 className="text-base font-semibold tracking-tight">{t("editorSections.services")}</h2>
              <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", openSections.services && "rotate-180")} />
            </button>
            {openSections.services && (
            <div className="space-y-4 border-t px-5 pb-5 pt-2">
            {services.map((service, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`service-title-${index}`}>{t("fields.serviceTitle", { number: index + 1 })}</Label>
                <Input
                  id={`service-title-${index}`}
                  value={service.title}
                  onChange={(event) => {
                    const next = [...services];
                    next[index] = { ...next[index], title: event.target.value };
                    setServices(next);
                  }}
                />
                <Textarea
                  value={service.desc}
                  onChange={(event) => {
                    const next = [...services];
                    next[index] = { ...next[index], desc: event.target.value };
                    setServices(next);
                  }}
                />
              </div>
            ))}
            </div>
            )}
          </div>

          <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("testimonials")}
              className="flex w-full items-center justify-between p-5 text-start hover:bg-muted/30 transition-colors"
              aria-expanded={openSections.testimonials}
            >
              <h2 className="text-base font-semibold tracking-tight">{t("editorSections.testimonials")}</h2>
              <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", openSections.testimonials && "rotate-180")} />
            </button>
            {openSections.testimonials && (
            <div className="space-y-4 border-t px-5 pb-5 pt-2">
            {testimonials.map((item, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`testimonial-name-${index}`}>{t("fields.testimonialName", { number: index + 1 })}</Label>
                <Input
                  id={`testimonial-name-${index}`}
                  value={item.name}
                  onChange={(event) => {
                    const next = [...testimonials];
                    next[index] = { ...next[index], name: event.target.value };
                    setTestimonials(next);
                  }}
                />
                <Input
                  value={item.role}
                  onChange={(event) => {
                    const next = [...testimonials];
                    next[index] = { ...next[index], role: event.target.value };
                    setTestimonials(next);
                  }}
                />
                <Textarea
                  value={item.quote}
                  onChange={(event) => {
                    const next = [...testimonials];
                    next[index] = { ...next[index], quote: event.target.value };
                    setTestimonials(next);
                  }}
                />
              </div>
            ))}
            </div>
            )}
          </div>

          <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("faq")}
              className="flex w-full items-center justify-between p-5 text-start hover:bg-muted/30 transition-colors"
              aria-expanded={openSections.faq}
            >
              <h2 className="text-base font-semibold tracking-tight">{t("editorSections.faq")}</h2>
              <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", openSections.faq && "rotate-180")} />
            </button>
            {openSections.faq && (
            <div className="space-y-4 border-t px-5 pb-5 pt-2">
            {faqs.map((item, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`faq-q-${index}`}>{t("fields.faqQuestion", { number: index + 1 })}</Label>
                <Input
                  id={`faq-q-${index}`}
                  value={item.q}
                  onChange={(event) => {
                    const next = [...faqs];
                    next[index] = { ...next[index], q: event.target.value };
                    setFaqs(next);
                  }}
                />
                <Textarea
                  value={item.a}
                  onChange={(event) => {
                    const next = [...faqs];
                    next[index] = { ...next[index], a: event.target.value };
                    setFaqs(next);
                  }}
                />
              </div>
            ))}
            </div>
            )}
          </div>

          <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("contact")}
              className="flex w-full items-center justify-between p-5 text-start hover:bg-muted/30 transition-colors"
              aria-expanded={openSections.contact}
            >
              <h2 className="text-base font-semibold tracking-tight">{t("editorSections.contact")}</h2>
              <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", openSections.contact && "rotate-180")} />
            </button>
            {openSections.contact && (
            <div className="space-y-4 border-t px-5 pb-5 pt-2">
            <div className="space-y-2">
              <Label htmlFor="contact-title">{t("fields.contactTitle")}</Label>
              <Input
                id="contact-title"
                value={contactTitle}
                onChange={(event) => setContactTitle(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-body">{t("fields.contactBody")}</Label>
              <Textarea
                id="contact-body"
                value={contactBody}
                onChange={(event) => setContactBody(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-button">{t("fields.contactButton")}</Label>
              <Input
                id="contact-button"
                value={contactButton}
                onChange={(event) => setContactButton(event.target.value)}
              />
            </div>
            </div>
            )}
          </div>

          <div className="rounded-2xl border border-s-4 border-s-primary/30 bg-primary/5 p-5 text-sm text-muted-foreground shadow-sm">
            <p className="font-semibold text-foreground">{t("tipTitle")}</p>
            <p className="mt-2 leading-relaxed">{t("tipBody")}</p>
          </div>
        </div>

        <div className={cn("overflow-hidden rounded-3xl border bg-card shadow-xl transition-all duration-300", paletteStyles.softBorder, previewMode === "mobile" && "max-w-[400px] mx-auto")}>
          <div className="flex items-center gap-3 border-b bg-muted/50 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex flex-1 items-center gap-2 rounded-lg border bg-background/80 px-3 py-2 text-xs text-muted-foreground">
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>{previewBrand.toLowerCase().replace(/\s+/g, "-")}.demo</span>
            </div>
            <div className="flex rounded-lg border bg-background/80 p-0.5">
              <button
                type="button"
                onClick={() => setPreviewMode("desktop")}
                title={t("preview.desktop")}
                className={cn(
                  "rounded-md p-1.5 transition-colors",
                  previewMode === "desktop" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Monitor className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("mobile")}
                title={t("preview.mobile")}
                className={cn(
                  "rounded-md p-1.5 transition-colors",
                  previewMode === "mobile" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-4 border-b px-4 py-4 sm:px-6 sm:py-5",
              paletteStyles.softBorder,
              paletteStyles.softBg,
              previewMode === "mobile" && "px-4 py-3"
            )}
          >
            <div className="flex items-center gap-3">
              <span className={cn("rounded-full border px-3 py-1 text-xs font-semibold", paletteStyles.badge)}>
                {t("previewBadge")}
              </span>
              <span className="text-sm font-semibold text-foreground">{previewBrand}</span>
            </div>
            <div className={cn(
                "flex gap-2",
                previewMode === "mobile" ? "flex-nowrap overflow-x-auto pb-1 px-1 min-w-0" : "flex-wrap"
              )}>
              {pages.map((page) => (
                <button
                  key={page.key}
                  type="button"
                  onClick={() => setActivePage(page.key)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    previewMode === "mobile" && "px-3 py-1",
                    activePage === page.key
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                  )}
                >
                  {page.label}
                </button>
              ))}
            </div>
          </div>

          {activePage === "home" && (
            <div className="animate-fade-in">
              <div className={cn("rounded-t-2xl p-4 sm:p-6", paletteStyles.heroBg, previewMode === "mobile" && "p-4")}>
                <div className={cn(
                  "grid gap-4 sm:gap-6",
                  previewMode === "mobile" ? "grid-cols-1" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,240px)]"
                )}>
                  <div className="space-y-3 sm:space-y-4">
                    <p className={cn("text-xs font-semibold uppercase tracking-[0.2em]", paletteStyles.accent)}>
                      {previewBrand}
                    </p>
                    <h2 className={cn("font-bold", previewMode === "mobile" ? "text-xl sm:text-2xl" : "text-3xl md:text-4xl")}>{heroHeadline}</h2>
                    <p className="text-sm text-muted-foreground">{heroSubhead}</p>
                    <div className="flex flex-wrap gap-2">
                      <Button className={cn("rounded-full", paletteStyles.button)}>{heroPrimary}</Button>
                      <Button variant="outline" className={cn("rounded-full border-2", paletteStyles.softBorder, paletteStyles.accent, "hover:bg-muted/50")}>{heroSecondary}</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">{toneLine}</p>
                  </div>
                  <div className={cn("relative overflow-hidden rounded-xl border border-white/70 bg-white/80 shadow-md", previewMode === "mobile" ? "aspect-video min-h-36" : "h-44")}>
                    <Image
                      src={template.heroImage}
                      alt={t("imageAlt", { brand: previewBrand })}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                </div>
              </div>

              <div className={cn(
                "grid gap-4 sm:gap-6 p-4 sm:p-6",
                previewMode === "mobile" ? "grid-cols-1 p-4" : "md:grid-cols-3"
              )}>
                {services.map((service, index) => (
                  <div key={index} className={cn("rounded-xl border p-4 shadow-sm", paletteStyles.softBorder, paletteStyles.softBg)}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t("labels.service")}
                    </p>
                    <p className="mt-2 text-sm font-medium text-foreground">{service.title}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{service.desc}</p>
                  </div>
                ))}
              </div>

              <div className={cn("px-4 pb-4 sm:px-6 sm:pb-6", previewMode === "mobile" && "px-4 pb-4")}>
                <h3 className="text-sm font-semibold text-foreground">{t("labels.testimonials")}</h3>
                <div className={cn(
                  "mt-4 grid gap-4",
                  previewMode === "mobile" ? "grid-cols-1" : "md:grid-cols-2"
                )}>
                  {testimonials.map((item, index) => (
                    <div key={index} className={cn("rounded-xl border p-4 shadow-sm", paletteStyles.softBorder, paletteStyles.softBg)}>
                      <p className="text-sm text-muted-foreground">“{item.quote}”</p>
                      <p className="mt-3 text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={cn("border-t px-4 py-4 sm:px-6 sm:py-6", paletteStyles.softBorder, previewMode === "mobile" && "px-4 py-4")}>
                <h3 className="text-sm font-semibold text-foreground">{t("labels.faq")}</h3>
                <div className="mt-4 space-y-3">
                  {faqs.map((item, index) => (
                    <div key={index} className={cn("rounded-xl border p-4 shadow-sm", paletteStyles.softBorder, paletteStyles.softBg)}>
                      <p className="text-sm font-semibold text-foreground">{item.q}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={cn("border-t bg-background px-4 py-4 sm:px-6 sm:py-5", paletteStyles.softBorder, previewMode === "mobile" && "px-4 py-4")}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t("nextStepTitle")}</p>
                    <p className="text-xs text-muted-foreground">{t("nextStepBody")}</p>
                  </div>
                  <Button className={cn("rounded-full", paletteStyles.button)} asChild>
                    <a href={`/${locale}/contact`}>{heroPrimary}</a>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activePage === "about" && (
            <div className={cn("animate-fade-in", previewMode === "mobile" ? "p-4" : "p-6")}>
              <div className={cn(
                "grid gap-6",
                previewMode === "mobile" ? "grid-cols-1" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,260px)]"
              )}>
                <div>
                  <p className={cn("text-xs font-semibold uppercase tracking-[0.2em]", paletteStyles.accent)}>
                    {t("labels.about")}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold">{aboutTitle}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{aboutBody}</p>
                  <div className={cn(
                    "mt-6 grid gap-3",
                    previewMode === "mobile" ? "grid-cols-1" : "sm:grid-cols-3"
                  )}>
                    {["stat1", "stat2", "stat3"].map((key) => (
                      <div key={key} className={cn("min-w-0 rounded-xl border p-3 shadow-sm", paletteStyles.softBorder, paletteStyles.softBg)}>
                        <p className="text-xs text-muted-foreground break-words">{t(`defaults.stats.${key}.label`)}</p>
                        <p className="mt-1 text-sm font-semibold text-foreground">{t(`defaults.stats.${key}.value`)}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative h-60 overflow-hidden rounded-xl border border-border/60 bg-muted/30">
                  <Image
                    src={template.aboutImage}
                    alt={t("imageAlt", { brand: previewBrand })}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>
          )}

          {activePage === "services" && (
            <div className={cn("animate-fade-in", previewMode === "mobile" ? "p-4" : "p-6")}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold">{t("labels.services")}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{t("defaults.servicesIntro")}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{t("servicesNote")}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setServices(getIndustryServices(t, industry));
                    setActiveServiceIndex(0);
                  }}
                >
                  {t("actions.resetServices")}
                </Button>
              </div>
              <div className={cn(
                "mt-6 grid gap-4",
                previewMode === "mobile" ? "grid-cols-1" : "md:grid-cols-3"
              )}>
                {services.map((service, index) => {
                  const isActive = index === activeServiceIndex;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveServiceIndex(index)}
                      className={cn(
                        "rounded-xl border p-4 text-start transition-all shadow-sm hover:shadow-md",
                        paletteStyles.softBorder,
                        isActive ? paletteStyles.highlight : paletteStyles.softBg,
                        isActive ? "shadow-sm" : "hover:shadow-sm"
                      )}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {t("labels.service")}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-foreground">{service.title}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{service.desc}</p>
                    </button>
                  );
                })}
              </div>
              <div className={cn("mt-6 rounded-xl border p-4 shadow-sm", paletteStyles.softBorder, paletteStyles.softBg)}>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {t("labels.serviceDetail")}
                </p>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {services[activeServiceIndex]?.title}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {services[activeServiceIndex]?.desc}
                </p>
              </div>

              <div className={cn("mt-6 rounded-xl border p-4 shadow-sm", paletteStyles.softBorder, paletteStyles.softBg)}>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {widgetConfig.title}
                </p>
                <p className="mt-2 text-sm font-semibold text-foreground">{widgetConfig.subtitle}</p>

                {widgetConfig.type === "booking" && (
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <label className="text-xs text-muted-foreground">
                      {widgetConfig.dateLabel}
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(event) => setBookingDate(event.target.value)}
                        className="mt-2 h-9 w-full rounded-md border bg-background px-2 text-xs"
                      />
                    </label>
                    <label className="text-xs text-muted-foreground">
                      {widgetConfig.timeLabel}
                      <select
                        value={bookingTime}
                        onChange={(event) => setBookingTime(event.target.value)}
                        className="mt-2 h-9 w-full rounded-md border bg-background px-2 text-xs"
                      >
                        {widgetConfig.times?.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="flex flex-col justify-end">
                      <Button className={cn("rounded-full", paletteStyles.button)} size="sm">
                        {widgetConfig.actionLabel}
                      </Button>
                    </div>
                    <p className="text-[11px] text-muted-foreground md:col-span-3">
                      {bookingDate
                        ? t("servicesInteractive.confirmed", { date: bookingDate, time: bookingTime })
                        : widgetConfig.helper}
                    </p>
                  </div>
                )}

                {widgetConfig.type === "options" && (
                  <div className="mt-4">
                    <p className="text-xs text-muted-foreground">{widgetConfig.optionLabel}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {widgetConfig.options?.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedOption(option)}
                          className={cn(
                            "rounded-full border px-3 py-1 text-xs font-medium",
                            selectedOption === option
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-muted-foreground"
                          )}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                      {t("servicesInteractive.selected", { value: selectedOption || "-" })}
                    </p>
                  </div>
                )}

                {widgetConfig.type === "checklist" && (
                  <div className="mt-4 space-y-2">
                    {widgetConfig.options?.map((option) => (
                      <label key={option} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <input
                          type="checkbox"
                          checked={checkedOptions.includes(option)}
                          onChange={(event) => {
                            const next = event.target.checked
                              ? [...checkedOptions, option]
                              : checkedOptions.filter((item) => item !== option);
                            setCheckedOptions(next);
                          }}
                        />
                        {option}
                      </label>
                    ))}
                    <p className="pt-2 text-xs text-muted-foreground">
                      {checkedOptions.length === 0
                        ? widgetConfig.helper
                        : t("servicesInteractive.count", { count: checkedOptions.length })}
                    </p>
                  </div>
                )}

                {widgetConfig.type === "slider" && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{widgetConfig.slider?.minLabel}</span>
                      <span>{widgetConfig.slider?.maxLabel}</span>
                    </div>
                    <input
                      type="range"
                      min={widgetConfig.slider?.min ?? 1}
                      max={widgetConfig.slider?.max ?? 5}
                      value={sliderValue}
                      onChange={(event) => setSliderValue(Number(event.target.value))}
                      className="mt-2 w-full"
                    />
                    <p className="mt-2 text-xs text-muted-foreground">
                      {t("servicesInteractive.level", { level: sliderValue })}
                    </p>
                    <div className="mt-3 flex items-center justify-between rounded-lg border border-border/60 bg-background px-3 py-2 text-xs">
                      <span>{widgetConfig.slider?.priceLabel}</span>
                      <span className="font-semibold">{(widgetConfig.slider?.basePrice ?? 200) * sliderValue}</span>
                    </div>
                  </div>
                )}

                {widgetConfig.type === "input" && (
                  <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
                    <label className="text-xs text-muted-foreground">
                      {widgetConfig.optionLabel}
                      <input
                        type="text"
                        value={inputValue}
                        onChange={(event) => setInputValue(event.target.value)}
                        placeholder={widgetConfig.placeholder}
                        className="mt-2 h-9 w-full rounded-md border bg-background px-2 text-xs"
                      />
                    </label>
                    <div className="flex items-end">
                      <Button className={cn("rounded-full", paletteStyles.button)} size="sm">
                        {widgetConfig.actionLabel}
                      </Button>
                    </div>
                    <p className="text-[11px] text-muted-foreground md:col-span-2">
                      {inputValue ? widgetConfig.helperActive : widgetConfig.helper}
                    </p>
                  </div>
                )}

                {mockItems.length > 0 && (
                  <div className={cn(
                      "mt-4 grid gap-3",
                      previewMode === "mobile" ? "grid-cols-1" : "md:grid-cols-2"
                    )}>
                    {mockItems.map((item) => (
                      <div
                        key={item.title}
                        className={cn("rounded-xl border p-3 shadow-sm", paletteStyles.softBorder, "bg-background")}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-foreground">{item.title}</p>
                          {item.badge ? (
                            <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase", paletteStyles.badge)}>
                              {item.badge}
                            </span>
                          ) : null}
                        </div>
                        {item.subtitle ? (
                          <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
                        ) : null}
                        {item.meta ? (
                          <p className="mt-2 text-[11px] text-muted-foreground">{item.meta}</p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activePage === "contact" && (
            <div className={cn("animate-fade-in", previewMode === "mobile" ? "p-4" : "p-6")}>
              <div className={cn(
                "grid gap-6",
                previewMode === "mobile" ? "grid-cols-1" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,280px)]"
              )}>
                <div>
                  <h2 className="text-2xl font-semibold">{contactTitle}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{contactBody}</p>
                  <div className={cn(
                  "mt-6 grid gap-3",
                  previewMode === "mobile" ? "grid-cols-1" : "sm:grid-cols-2"
                )}>
                    <div className={cn("min-w-0 rounded-xl border px-3 py-2 text-xs text-muted-foreground shadow-sm break-words", paletteStyles.softBorder, paletteStyles.softBg)}>
                      {t("defaults.contactFieldName")}
                    </div>
                    <div className={cn("min-w-0 rounded-xl border px-3 py-2 text-xs text-muted-foreground shadow-sm break-words", paletteStyles.softBorder, paletteStyles.softBg)}>
                      {t("defaults.contactFieldEmail")}
                    </div>
                    <div className={cn("min-w-0 rounded-xl border px-3 py-2 text-xs text-muted-foreground shadow-sm break-words", paletteStyles.softBorder, paletteStyles.softBg)}>
                      {t("defaults.contactFieldCompany")}
                    </div>
                    <div className={cn("min-w-0 rounded-xl border px-3 py-2 text-xs text-muted-foreground shadow-sm break-words", paletteStyles.softBorder, paletteStyles.softBg)}>
                      {t("defaults.contactFieldBudget")}
                    </div>
                  </div>
                  <div className={cn("mt-3 rounded-xl border px-3 py-6 text-xs text-muted-foreground shadow-sm", paletteStyles.softBorder, paletteStyles.softBg)}>
                    {t("defaults.contactFieldMessage")}
                  </div>
                </div>
                <div className={cn("rounded-xl border p-4 shadow-sm", paletteStyles.softBorder, paletteStyles.highlight)}>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{t("labels.nextStep")}</p>
                  <p className="mt-2 text-sm font-semibold text-foreground">{t("defaults.contactCardTitle")}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{t("defaults.contactCardBody")}</p>
                  <Button className={cn("mt-4 rounded-full", paletteStyles.button)}>{contactButton}</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getIndustryServices(t: ReturnType<typeof useTranslations>, industry: string) {
  const baseKey = `defaults.servicesByIndustry.${industry}`;
  return [0, 1, 2].map((index) => ({
    title: t(`${baseKey}.${index}.title`),
    desc: t(`${baseKey}.${index}.desc`)
  }));
}

function getServiceWidgetConfig(
  t: ReturnType<typeof useTranslations>,
  industry: string,
  index: number
): {
  type: "booking" | "options" | "checklist" | "slider" | "input";
  title: string;
  subtitle: string;
  optionLabel?: string;
  options?: string[];
  times?: string[];
  dateLabel?: string;
  timeLabel?: string;
  actionLabel?: string;
  helper?: string;
  helperActive?: string;
  placeholder?: string;
  slider?: {
    min: number;
    max: number;
    minLabel: string;
    maxLabel: string;
    priceLabel: string;
    basePrice: number;
    defaultValue: number;
  };
} {
  const key = `widgets.${industry}.${index}`;
  const type = t(`${key}.type`) as "booking" | "options" | "checklist" | "slider" | "input";
  const options = t(`${key}.options`).split("|");
  const times = t(`${key}.times`).split("|");
  return {
    type,
    title: t(`${key}.title`),
    subtitle: t(`${key}.subtitle`),
    optionLabel: t(`${key}.optionLabel`),
    options: options[0] ? options : [],
    times: times[0] ? times : [],
    dateLabel: t(`${key}.dateLabel`),
    timeLabel: t(`${key}.timeLabel`),
    actionLabel: t(`${key}.actionLabel`),
    helper: t(`${key}.helper`),
    helperActive: t(`${key}.helperActive`),
    placeholder: t(`${key}.placeholder`),
    slider: {
      min: Number(t(`${key}.slider.min`)),
      max: Number(t(`${key}.slider.max`)),
      minLabel: t(`${key}.slider.minLabel`),
      maxLabel: t(`${key}.slider.maxLabel`),
      priceLabel: t(`${key}.slider.priceLabel`),
      basePrice: Number(t(`${key}.slider.basePrice`)),
      defaultValue: Number(t(`${key}.slider.defaultValue`))
    }
  };
}

function getServiceMockItems(input: {
  industry: string;
  index: number;
  selectedOption: string;
  optionsList?: string[];
  inputValue: string;
  sliderValue: number;
  checkedOptions: string[];
  bookingDate: string;
  bookingTime: string;
}): { title: string; subtitle?: string; meta?: string; badge?: string }[] {
  const { industry, index, selectedOption, optionsList, inputValue, sliderValue, checkedOptions, bookingDate, bookingTime } = input;
  const optionIndex = Math.max(0, optionsList?.indexOf(selectedOption) ?? 0);

  if (industry === "retail" && index === 0) {
    const lists = [
      [
        { title: "Stone Knit Set", subtitle: "New drop", meta: "SAR 320" },
        { title: "Desert Utility Bag", subtitle: "Limited", meta: "SAR 180" }
      ],
      [
        { title: "Ridge Sneakers", subtitle: "Top rated", meta: "SAR 540" },
        { title: "Classic Linen Shirt", subtitle: "Bestseller", meta: "SAR 210" }
      ],
      [
        { title: "Spring Layer Jacket", subtitle: "Seasonal", meta: "SAR 460" },
        { title: "Weekend Tote", subtitle: "Trending", meta: "SAR 190" }
      ],
      [
        { title: "Studio Hoodie", subtitle: "Sale", meta: "SAR 120" },
        { title: "Daily Joggers", subtitle: "Last sizes", meta: "SAR 140" }
      ]
    ];
    return lists[optionIndex] ?? lists[0];
  }

  if (industry === "retail" && index === 1) {
    if (!inputValue) {
      return [
        { title: "SKU 4821 - Ridge Sneakers", subtitle: "In stock", meta: "Riyadh (18)" },
        { title: "SKU 7710 - Linen Shirt", subtitle: "Low stock", meta: "Jeddah (4)" }
      ];
    }
    return [
      {
        title: `Result for "${inputValue}"`,
        subtitle: "In stock",
        meta: "Riyadh (12) | Dammam (6)"
      }
    ];
  }

  if (industry === "retail" && index === 2) {
    return [
      {
        title: "Bundle preview",
        subtitle: `Size level ${sliderValue}`,
        meta: `Estimated uplift ${sliderValue * 8}%`
      },
      {
        title: "Suggested offer",
        subtitle: "Buy 2 get 15%",
        meta: "Auto applied at checkout"
      }
    ];
  }

  if (industry === "clinic" && index === 0) {
    return [
      {
        title: bookingDate ? `Appointment ${bookingDate}` : "Appointment preview",
        subtitle: bookingTime ? `Time ${bookingTime}` : "Pick a time",
        meta: "Doctor assignment shown at confirmation"
      }
    ];
  }

  if (industry === "clinic" && index === 1) {
    const lists = [
      [
        { title: "Skin consultation", subtitle: "30 min", meta: "SAR 300" },
        { title: "Laser session", subtitle: "45 min", meta: "SAR 650" }
      ],
      [
        { title: "Dental checkup", subtitle: "25 min", meta: "SAR 220" },
        { title: "Whitening", subtitle: "60 min", meta: "SAR 780" }
      ],
      [
        { title: "Nutrition consult", subtitle: "45 min", meta: "SAR 280" },
        { title: "Physio session", subtitle: "40 min", meta: "SAR 340" }
      ],
      [
        { title: "Lab package", subtitle: "Same day", meta: "SAR 450" },
        { title: "Imaging review", subtitle: "30 min", meta: "SAR 320" }
      ]
    ];
    return lists[optionIndex] ?? lists[0];
  }

  if (industry === "clinic" && index === 2) {
    return (checkedOptions.length ? checkedOptions : ["Upload insurance", "Bring ID"]).map((item) => ({
      title: item,
      subtitle: "Checklist item",
      meta: "Visible in patient prep"
    }));
  }

  if (industry === "realestate" && index === 0) {
    const lists = [
      [
        { title: "Palm View 2BR", subtitle: "Riyadh", meta: "SAR 1.8M" },
        { title: "Marina Loft", subtitle: "Jeddah", meta: "SAR 2.1M" }
      ],
      [
        { title: "Desert Villa 4BR", subtitle: "Riyadh", meta: "SAR 4.6M" },
        { title: "Coastal Villa", subtitle: "Jeddah", meta: "SAR 5.2M" }
      ],
      [
        { title: "Office Tower Unit", subtitle: "Financial district", meta: "SAR 9.4M" },
        { title: "Retail frontage", subtitle: "Downtown", meta: "SAR 6.8M" }
      ],
      [
        { title: "Skyline Residences", subtitle: "Phase 2", meta: "SAR 1.2M" },
        { title: "Garden District", subtitle: "Launch offer", meta: "SAR 950k" }
      ]
    ];
    return lists[optionIndex] ?? lists[0];
  }

  if (industry === "realestate" && index === 1) {
    return [
      {
        title: "Tour request",
        subtitle: bookingDate ? `Date ${bookingDate}` : "Choose a date",
        meta: bookingTime ? `Time ${bookingTime}` : "Pick a time"
      },
      { title: "Assigned agent", subtitle: "Noura Al Saud", meta: "Response in 2 hours" }
    ];
  }

  if (industry === "realestate" && index === 2) {
    const range = sliderValue * 1.5;
    return [
      {
        title: "Estimated range",
        subtitle: `${range.toFixed(1)}M - ${(range + 1.2).toFixed(1)}M SAR`,
        meta: "Updated with slider"
      }
    ];
  }

  if (industry === "restaurant" && index === 0) {
    return [
      {
        title: "Table for 2",
        subtitle: bookingDate ? bookingDate : "Select date",
        meta: bookingTime ? bookingTime : "Select time"
      },
      { title: "Seating", subtitle: "Window table", meta: "Auto assigned" }
    ];
  }

  if (industry === "restaurant" && index === 1) {
    const lists = [
      [
        { title: "Spiced lamb", subtitle: "Signature", meta: "SAR 95" },
        { title: "Saffron risotto", subtitle: "Seasonal", meta: "SAR 78" }
      ],
      [
        { title: "Citrus salad", subtitle: "Fresh", meta: "SAR 42" },
        { title: "Herb chicken", subtitle: "Seasonal", meta: "SAR 68" }
      ],
      [
        { title: "Roasted cauliflower", subtitle: "Vegan", meta: "SAR 54" },
        { title: "Lentil bowl", subtitle: "Vegan", meta: "SAR 46" }
      ],
      [
        { title: "Date cake", subtitle: "Dessert", meta: "SAR 38" },
        { title: "Rose panna cotta", subtitle: "Dessert", meta: "SAR 36" }
      ]
    ];
    return lists[optionIndex] ?? lists[0];
  }

  if (industry === "restaurant" && index === 2) {
    return (checkedOptions.length ? checkedOptions : ["Halal", "Vegan"]).map((item) => ({
      title: item,
      subtitle: "Tag applied",
      meta: "Shown on menu cards"
    }));
  }

  if (industry === "education" && index === 0) {
    const lists = [
      [
        { title: "Robotics 101", subtitle: "8 weeks", meta: "Starts Sep" },
        { title: "Data foundations", subtitle: "10 weeks", meta: "Starts Oct" }
      ],
      [
        { title: "Startup finance", subtitle: "6 weeks", meta: "Starts Aug" },
        { title: "Marketing lab", subtitle: "8 weeks", meta: "Starts Sep" }
      ],
      [
        { title: "UI bootcamp", subtitle: "6 weeks", meta: "Starts Oct" },
        { title: "Brand systems", subtitle: "5 weeks", meta: "Starts Nov" }
      ],
      [
        { title: "English track", subtitle: "12 weeks", meta: "Starts Sep" },
        { title: "Arabic writing", subtitle: "6 weeks", meta: "Starts Aug" }
      ]
    ];
    return lists[optionIndex] ?? lists[0];
  }

  if (industry === "education" && index === 1) {
    return [
      {
        title: "Open day session",
        subtitle: bookingDate ? bookingDate : "Select date",
        meta: bookingTime ? bookingTime : "Select time"
      },
      { title: "Campus tour", subtitle: "20 seats", meta: "Auto hold" }
    ];
  }

  if (industry === "education" && index === 2) {
    return (checkedOptions.length ? checkedOptions : ["Transcript", "Interview"]).map((item) => ({
      title: item,
      subtitle: "Requirement",
      meta: "Visible in application"
    }));
  }

  if (industry === "startup" && index === 0) {
    const lists = [
      [
        { title: "Up to 3 seats", subtitle: "Basic analytics", meta: "SAR 1,200" },
        { title: "Email support", subtitle: "48h response", meta: "Included" }
      ],
      [
        { title: "Up to 10 seats", subtitle: "Advanced analytics", meta: "SAR 2,800" },
        { title: "Team workflows", subtitle: "Shared dashboards", meta: "Included" }
      ],
      [
        { title: "Unlimited seats", subtitle: "Custom roles", meta: "SAR 5,200" },
        { title: "SLAs", subtitle: "Priority support", meta: "Included" }
      ]
    ];
    return lists[optionIndex] ?? lists[0];
  }

  if (industry === "startup" && index === 1) {
    return (checkedOptions.length ? checkedOptions : ["Slack", "Stripe"]).map((item) => ({
      title: item,
      subtitle: "Integration",
      meta: "Connected in demo"
    }));
  }

  if (industry === "startup" && index === 2) {
    return [
      {
        title: "Estimated seats",
        subtitle: `${sliderValue * 5} users`,
        meta: `Projected MRR ${sliderValue * 420}`
      }
    ];
  }

  return [];
}
