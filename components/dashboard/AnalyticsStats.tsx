import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type StatItem = {
  title: string;
  value: string | number;
};

export function AnalyticsStats({ items }: { items: StatItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Card key={item.title} className="dashboard-card border-border/80 bg-card">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">{item.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold tabular-nums tracking-tight text-foreground md:text-3xl">
              {item.value}
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
