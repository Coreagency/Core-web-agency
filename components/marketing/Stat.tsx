import { cn } from "@/lib/utils";

export function Stat({
  value,
  label,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  value: React.ReactNode;
  label: React.ReactNode;
}) {
  return (
    <div
      className={cn("text-start", className)}
      {...props}
    >
      <span className="block text-lg font-bold text-foreground tabular-nums">{value}</span>
      <span className="block text-sm text-muted-foreground">{label}</span>
    </div>
  );
}
