import { cn } from "@/lib/utils";

export function FeatureList({
  items,
  className,
  ...props
}: React.HTMLAttributes<HTMLUListElement> & {
  items: { title: string; description?: string; icon?: React.ReactNode }[];
}) {
  return (
    <ul className={cn("space-y-6 text-start", className)} {...props}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-4">
          {item.icon && (
            <span className="mt-0.5 shrink-0 text-primary" aria-hidden>
              {item.icon}
            </span>
          )}
          <div>
            <span className="font-semibold text-foreground">{item.title}</span>
            {item.description && (
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
