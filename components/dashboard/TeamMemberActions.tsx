"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function TeamMemberActions({
  profileId,
  isActive,
  currentUserId,
  isAdmin
}: {
  profileId: string;
  isActive: boolean;
  currentUserId: string;
  isAdmin: boolean;
}) {
  const t = useTranslations("teamPage");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const isSelf = profileId === currentUserId;
  if (!isAdmin || isSelf) return null;

  const handleToggle = () => {
    startTransition(async () => {
      const res = await fetch("/api/profiles/set-active", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId, is_active: !isActive })
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error === "cannot_deactivate_self" ? t("roleUpdateError") : "Error");
        return;
      }
      toast.success(isActive ? t("deactivateSuccess") : t("activateSuccess"));
      router.refresh();
    });
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggle}
      disabled={isPending}
    >
      {isActive ? t("deactivate") : t("activate")}
    </Button>
  );
}
