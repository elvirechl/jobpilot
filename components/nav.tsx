import Link from "next/link";

export default function Nav() {
  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link className="hover:underline" href="/">
        Tableau de bord
      </Link>
      <Link className="hover:underline" href="/assistant">
        Assistant
      </Link>
    </nav>
  );
}
