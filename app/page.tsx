import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { applications } from "@/lib/mock-data";
import KanbanColumn from "@/components/kanban-column";
import { Status } from "@/lib/types";

const columns: { status: Status; title: string }[] = [
  { status: "todo", title: "À postuler" },
  { status: "applied", title: "Candidature envoyée" },
  { status: "interview", title: "Entretien" },
  { status: "offer", title: "Offre reçue" },
];

export default function Home() {
  return (
    <main className="p-8 flex flex-col gap-4">
      <h1 className="text-3xl font-bold">JobPilot</h1>
      <Button className="w-fit" variant="outline">
        <Plus data-icon="inline-start" /> Ajouter une offre
      </Button>
      <div className="grid grid-cols-4 gap-4">
        {columns.map((column) => (
          <KanbanColumn
            key={column.status}
            title={column.title}
            applications={applications.filter(
              (application) => application.status === column.status,
            )}
          />
        ))}
      </div>
    </main>
  );
}
