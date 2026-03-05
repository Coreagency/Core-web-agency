"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

type TrackedLinkProps = {
  href: string;
  locale?: string;
  eventName: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

export function TrackedLink({ href, locale, eventName, className, children, onClick }: TrackedLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        trackEvent({
          eventName,
          locale,
          path: href
        });
        onClick?.();
      }}
    >
      {children}
    </Link>
  );
}
