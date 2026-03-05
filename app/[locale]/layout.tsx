import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Cairo } from "next/font/google";

import { getDirection, isLocale, locales } from "@/i18n/routing";
import { Providers } from "@/components/providers";
import { DocumentLocale } from "@/components/site/DocumentLocale";
import { AnalyticsTracker } from "@/components/site/AnalyticsTracker";

const cairo = Cairo({ subsets: ["latin", "arabic"], variable: "--font-cairo" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const messages = await getMessages();
  const dir = getDirection(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Providers>
        <div lang={locale} dir={dir} className={cairo.className}>
          <DocumentLocale locale={locale} dir={dir} />
          <AnalyticsTracker />
          {children}
        </div>
      </Providers>
    </NextIntlClientProvider>
  );
}
