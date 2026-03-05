"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import type { Profile } from "@/lib/supabase/types";

export function LeadOwnerSelect({
  leadId,
  ownerId,
  members
}: {
  leadId: string;
  ownerId: string | null;
  members: Profile[];
}) {
  const t = useTranslations();
  const [value, setValue] = useState(ownerId ?? "");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <select
      value={value}
      className="h-9 min-w-[150px] rounded-md border bg-background px-2 text-xs"
      disabled={isPending}
      onChange={(e) => {
        const nextValue = e.target.value;
        setValue(nextValue);
        startTransition(async () => {
          const owner = members.find((member) => member.id === nextValue);
          const response = await fetch("/api/leads/assign-owner", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              leadId,
              ownerId: nextValue || null,
              ownerName: owner?.full_name || null
            })
          });

          if (!response.ok) {
            toast.error(t("leadsTable.ownerUpdateError"));
            return;
          }
          toast.success(t("leadsTable.ownerUpdateSuccess"));
          router.refresh();
        });
      }}
    >
      <option value="">{t("leadsTable.unassigned")}</option>
      {members.map((member) => (
        <option key={member.id} value={member.id}>
          {member.full_name || member.id}
        </option>
      ))}
    </select>
  );
}
