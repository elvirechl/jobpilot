import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { applications } from "@/lib/mock-data";
import KanbanBoard from "@/components/kanban-board";

export default function Home() {
  return (
    <main className="p-8 flex flex-col gap-4">
      <h1 className="text-3xl font-bold">JobPilot</h1>
      <KanbanBoard initialApplications={applications} />
    </main>
  );
}
