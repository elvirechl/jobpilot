import { Status } from "./types";

export const columns: { status: Status; title: string }[] = [
  { status: "todo", title: "À postuler" },
  { status: "applied", title: "Candidature envoyée" },
  { status: "interview", title: "Entretien" },
  { status: "offer", title: "Offre reçue" },
];