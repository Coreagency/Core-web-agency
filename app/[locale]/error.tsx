"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const t = useTranslations("errors");

  return (
    <div className="container flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-16">
      <h1 className="text-xl font-semibold">{t("errorTitle")}</h1>
      <p className="max-w-md text-center text-sm text-muted-foreground">
        {error.message || t("errorDescription")}
      </p>
      <Button onClick={reset}>{t("retry")}</Button>
    </div>
  );
}
