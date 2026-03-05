import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import type { TopPageRow } from "@/lib/data";

export function TopPagesTable({
  data,
  pageColumn,
  viewsColumn
}: {
  data: TopPageRow[];
  pageColumn: string;
  viewsColumn: string;
}) {
  if (data.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No page views recorded yet.</p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border/60 hover:bg-transparent">
          <TableHead className="text-muted-foreground font-medium">{pageColumn}</TableHead>
          <TableHead className="text-end text-muted-foreground font-medium">{viewsColumn}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.path} className="border-border/50">
            <TableCell className="font-mono text-sm text-foreground">{row.path || "/"}</TableCell>
            <TableCell className="text-end tabular-nums font-medium">{row.views}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
