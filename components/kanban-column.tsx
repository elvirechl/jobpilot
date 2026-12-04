import ApplicationCard from "@/components/application-card";
import type { Application, Status } from "@/lib/types";

type KanbanColumnProps = {
  title: string;
  applications: Application[];
  onMove: (id: string, newStatus: Status) => void;
};

export default function KanbanColumn({
  title,
  applications,
  onMove,
}: KanbanColumnProps) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-semibold">
        {title} ({applications.length})
      </h2>
      {applications.map((application) => (
        <ApplicationCard
          onMove={onMove}
          key={application.id}
          application={application}
        />
      ))}
    </div>
  );
}
