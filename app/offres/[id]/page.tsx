export default async function OffrePage({ params }: PageProps<"/offres/[id]">) {
  const { id } = await params;
  return <h1>Offre n° {id}</h1>;
}
