"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { AddMemberDialog } from "@/components/dashboard/AddMemberDialog";

export function TeamPageAddMember({ isAdmin }: { isAdmin: boolean }) {
  const t = useTranslations("teamPage");
  const [dialogOpen, setDialogOpen] = useState(false);

  if (!isAdmin) return null;

  return (
    <>
      <Button onClick={() => setDialogOpen(true)} size="sm">
        <Plus className="h-4 w-4 me-2 rtl:rotate-180" />
        {t("addMember")}
      </Button>
      <AddMemberDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
