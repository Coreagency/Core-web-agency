import { LeadsTableSkeleton } from "@/components/dashboard/LeadsTableSkeleton";

export default function LeadsLoading() {
  return (
    <div className="space-y-2">
      <LeadsTableSkeleton />
    </div>
  );
}
