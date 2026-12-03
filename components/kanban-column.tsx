import ApplicationCard from "@/components/application-card";
import type { Application } from "@/lib/types";

type KanbanColumnProps = {
  title: string;
  applications: Application[];
};

export default function KanbanColumn({
  title,
  applications,
}: KanbanColumnProps) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-semibold">
        {title} ({applications.length})
      </h2>
      {applications.map((application) => (
        <ApplicationCard key={application.id} application={application} />
      ))}
    </div>
  );
}
