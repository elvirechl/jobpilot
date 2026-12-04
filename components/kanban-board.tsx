"use client";

import { useState } from "react";
import type { Application, Status } from "@/lib/types";
import KanbanColumn from "@/components/kanban-column";
import { columns } from "@/lib/columns";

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

  return (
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
  );
}
