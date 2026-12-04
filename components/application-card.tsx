import type { Application, Status } from "@/lib/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { columns } from "@/lib/columns";

type ApplicationCardProps = {
  application: Application;
  onMove: (id: string, newStatus: Status) => void;
};

export default function ApplicationCard({
  application,
  onMove,
}: ApplicationCardProps) {
  return (
    <Card className="bg-muted rounded-xl p-3">
      <CardHeader>
        <CardTitle>{application.position}</CardTitle>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Déplacer la candidature"
              >
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Déplacer vers</DropdownMenuLabel>
              {columns
                .filter((column) => column.status !== application.status)
                .map((column) => (
                  <DropdownMenuItem
                    key={column.status}
                    onClick={() => onMove(application.id, column.status)}
                  >
                    {column.title}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent>
        <p>{application.company}</p>
        <p>{new Date(application.date).toLocaleDateString("fr-FR")}</p>
      </CardContent>
      <CardFooter>
        <Link className="hover:underline" href={`/offres/${application.id}`}>
          Voir mon offre
        </Link>
      </CardFooter>
    </Card>
  );
}
