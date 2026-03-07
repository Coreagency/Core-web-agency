"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const SOLUTIONS = [
  { slug: "retail", key: "retailTitle" },
  { slug: "clinics", key: "clinicsTitle" },
  { slug: "real-estate", key: "realestateTitle" },
  { slug: "startups", key: "startupsTitle" },
  { slug: "food-beverage", key: "foodBeverageTitle" },
  { slug: "education", key: "educationTitle" },
] as const;

export function SolutionsNavDropdown({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const tIndustry = useTranslations("industryFocus");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1 rounded-lg text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground">
          {t("solutions")}
          <ChevronDown className="h-4 w-4 rtl:rotate-180" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-[12rem]">
        {SOLUTIONS.map(({ slug, key }) => (
          <DropdownMenuItem key={slug} asChild>
            <Link href={`/${locale}/solutions/${slug}`}>{tIndustry(key)}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
