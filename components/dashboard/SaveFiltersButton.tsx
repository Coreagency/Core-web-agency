"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

type Props = {
  q: string;
  status: string;
  owner: string;
  from: string;
  to: string;
  view: string;
};

export function SaveFiltersButton({ q, status, owner, from, to, view }: Props) {
  const t = useTranslations("leadsTable");
  const [loading, setLoading] = useState(false);

  return (
    <Button
      variant="outline"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        try {
          const response = await fetch("/api/preferences", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              key: "leads_filters",
              value: { q, status, owner, from, to, view: view || "all" }
            })
          });
          if (!response.ok) {
            toast.error(t("savedFiltersError"));
            return;
          }
          toast.success(t("savedFiltersSuccess"));
        } finally {
          setLoading(false);
        }
      }}
    >
      {loading ? t("common.loading") : t("saveFilters")}
    </Button>
  );
}
