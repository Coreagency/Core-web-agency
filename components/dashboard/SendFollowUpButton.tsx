"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function SendFollowUpButton({ leadId }: { leadId: string }) {
  const [isPending, startTransition] = useTransition();
  const t = useTranslations();
  const router = useRouter();

  return (
    <Button
      size="sm"
      variant="outline"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          const response = await fetch("/api/leads/follow-up", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ leadId })
          });

          if (!response.ok) {
            toast.error(t("leadsTable.followUpError"));
            return;
          }
          toast.success(t("leadsTable.followUpSuccess"));
          router.refresh();
        })
      }
    >
      {t("leadsTable.followUpAction")}
    </Button>
  );
}
