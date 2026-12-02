import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";

export default function Home() {
  return (
    <main className="p-8 flex flex-col gap-4">
      <h1 className="text-3xl font-bold">JobPilot</h1>{" "}
      <Button className="w-fit" variant="outline">
        <Plus data-icon="inline-start" /> Ajouter une offre
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Mes candidatures</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Voici mes candidatures</p>
        </CardContent>
      </Card>
    </main>
  );
}
