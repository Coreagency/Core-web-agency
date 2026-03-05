"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

export function RoleChangeSelect({
  profileId,
  currentRole,
  isAdmin,
  currentUserId
}: {
  profileId: string;
  currentRole: "admin" | "member";
  isAdmin: boolean;
  currentUserId: string;
}) {
  const t = useTranslations();
  const [value, setValue] = useState(currentRole);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const canChange = isAdmin && profileId !== currentUserId;

  if (!canChange) {
    return <span className="rounded-full border px-2 py-0.5 text-xs uppercase">{currentRole}</span>;
  }

  return (
    <select
      value={value}
      className="h-9 min-w-[100px] rounded-md border bg-background px-2 text-xs"
      disabled={isPending}
      onChange={(e) => {
        const nextValue = e.target.value as "admin" | "member";
        setValue(nextValue);
        startTransition(async () => {
          const response = await fetch("/api/profiles/update-role", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ profileId, role: nextValue })
          });

          if (!response.ok) {
            toast.error(t("teamPage.roleUpdateError"));
            return;
          }
          toast.success(t("teamPage.roleUpdateSuccess"));
          router.refresh();
        });
      }}
    >
      <option value="member">{t("teamPage.roleMember")}</option>
      <option value="admin">{t("teamPage.roleAdmin")}</option>
    </select>
  );
}
