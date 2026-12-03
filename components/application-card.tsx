import type { Application } from "@/lib/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import Link from "next/link";

type ApplicationCardProps = { application: Application };

export default function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <Card className="bg-muted rounded-xl p-3">
      <CardHeader>
        <CardTitle>{application.position}</CardTitle>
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
