"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import type { LeadStatus } from "@/lib/supabase/types";

const statuses: LeadStatus[] = ["new", "contacted", "proposal", "won", "lost"];

export function LeadStatusSelect({ leadId, value }: { leadId: string; value: LeadStatus }) {
  const t = useTranslations();
  const [status, setStatus] = useState<LeadStatus>(value);
  const [isPending, startTransition] = useTransition();
  const supabase = createClient();
  const router = useRouter();

  return (
    <select
      className="h-9 rounded-md border bg-background px-2 text-xs"
      disabled={isPending}
      value={status}
      onChange={(e) => {
        const previous = status;
        const nextStatus = e.target.value as LeadStatus;
        setStatus(nextStatus);
        startTransition(async () => {
          const { error } = await supabase.from("leads").update({ status: nextStatus }).eq("id", leadId);
          if (error) {
            setStatus(previous);
            toast.error(t("leadsTable.statusUpdateError"));
            return;
          }
          toast.success(t("leadsTable.statusUpdateSuccess"));
          router.refresh();
        });
      }}
    >
      {statuses.map((item) => (
        <option key={item} value={item}>
          {t(`leadsTable.statuses.${item}`)}
        </option>
      ))}
    </select>
  );
}
