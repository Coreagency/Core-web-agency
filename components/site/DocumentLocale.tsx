"use client";

import { useEffect } from "react";

export function DocumentLocale({ locale, dir }: { locale: "en" | "ar"; dir: "ltr" | "rtl" }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return null;
}
