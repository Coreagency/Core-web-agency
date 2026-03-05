import { cn } from "@/lib/utils";

type SectionVariant = "plain" | "tint";

export function Section({
  variant = "plain",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  variant?: SectionVariant;
}) {
  return (
    <section
      className={cn(
        "py-20 md:py-24 lg:py-section-lg",
        variant === "tint" && "bg-muted",
        className
      )}
      {...props}
    >
      <div className="container">{children}</div>
    </section>
  );
}
