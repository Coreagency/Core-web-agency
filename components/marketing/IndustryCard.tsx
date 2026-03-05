"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function IndustryCard({
  href,
  title,
  description,
  icon,
  learnMoreLabel = "Learn more",
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  learnMoreLabel?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col rounded-xl border border-border bg-card p-6 text-start shadow-sm transition-all hover:shadow-md hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      {...props}
    >
      {icon && (
        <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden>
          {icon}
        </span>
      )}
      <h3 className="text-subsection font-semibold">{title}</h3>
      <p className="mt-2 max-w-read text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
        <span className="group-hover:underline">{learnMoreLabel}</span>
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
      </span>
    </Link>
  );
}
