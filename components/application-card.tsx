import type { Application } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";

type ApplicationCardProps = { application: Application };

export default function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{application.company}</CardTitle>
      </CardHeader>
      <CardContent>
        <Link className="hover:underline" href={`/offres/${application.id}`}>
          Voir mon offre
        </Link>
        <p>{application.position}</p>
        <p>{application.date}</p>
      </CardContent>
    </Card>
  );
}
