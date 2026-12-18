"use client";

// Client Component: it needs the current path to highlight the active link.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes } from "@/lib/routes";

export function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className="flex flex-wrap gap-1">
        {routes.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-card px-3 text-sm font-medium ${
                  active ? "bg-accent text-on-accent" : "text-muted hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
