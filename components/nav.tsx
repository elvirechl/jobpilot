"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link
        className={cn("hover:underline", pathname === "/" ? "font-bold" : "")}
        href="/"
      >
        Tableau de bord
      </Link>
      <Link
        className={cn(
          "hover:underline",
          pathname === "/assistant" ? "font-bold" : "",
        )}
        href="/assistant"
      >
        Assistant
      </Link>
    </nav>
  );
}
