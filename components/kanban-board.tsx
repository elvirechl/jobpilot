"use client";

import { useState } from "react";
import type { Application, Status } from "@/lib/types";
import KanbanColumn from "@/components/kanban-column";
import { columns } from "@/lib/columns";
import AddApplicationDialog from "@/components/add-application-dialog";

type KanbanBoardProps = { initialApplications: Application[] };

export default function KanbanBoard({ initialApplications }: KanbanBoardProps) {
  const [applications, setApplications] =
    useState<Application[]>(initialApplications);

  function moveApplication(id: string, newStatus: Status) {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    );
  }

  function addApplication(newApplication: Omit<Application, "id">) {
    setApplications((prev) => [
      ...prev,
      { ...newApplication, id: crypto.randomUUID() },
    ]);
  }

  return (
    <div className="flex flex-col gap-4">
      <AddApplicationDialog onAdd={addApplication} />
      <div className="grid grid-cols-4 gap-4">
        {columns.map((column) => (
          <KanbanColumn
            onMove={moveApplication}
            key={column.status}
            title={column.title}
            applications={applications.filter(
              (application) => application.status === column.status,
            )}
          />
        ))}
      </div>
    </div>
  );
}
