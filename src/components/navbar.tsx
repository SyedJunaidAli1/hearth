"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROLE_PARTS } from "@/lib/data";
import { RoleSelector, useSavedRole } from "@/components/role-selector";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_ITEMS = [
  { key: "projects", label: "Projects", path: "/projects" },
  { key: "clients", label: "Clients", path: "/clients" },
  { key: "finance", label: "Finance", path: "/finance" },
  { key: "hiring", label: "Hiring", path: "/hiring" },
  { key: "sales", label: "Sales", path: "/sales" },
];

export function Navbar() {
  const pathname = usePathname();
  const [role, setRole] = useSavedRole("editor");
  const allowed = new Set(ROLE_PARTS[role]);
  const visibleItems = NAV_ITEMS.filter((i) => allowed.has(i.key));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
            H
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="font-bold text-base tracking-tight">Hearth</div>
            <div className="text-[11px] text-muted-foreground">Five apps · One home</div>
          </div>
        </Link>

        <nav
          aria-label="Parts"
          className="flex flex-1 items-center gap-1 overflow-x-auto scrollbar-hide"
        >
          {visibleItems.map((item) => {
            const active =
              pathname === item.path || pathname.startsWith(item.path + "/");
            return (
              <Link
                key={item.key}
                href={item.path}
                aria-current={active ? "page" : undefined}
                className={[
                  "rounded-md px-3 py-1.5 text-small font-medium transition-colors whitespace-nowrap",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                ].filter(Boolean).join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center border-l border-border pl-2 shrink-0">
          <Link
            href="/design-system"
            aria-current={pathname === "/design-system" ? "page" : undefined}
            className={[
              "inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap",
              pathname === "/design-system"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            ].join(" ")}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
            Design system
          </Link>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-2">
            <RoleSelector value={role} onChange={setRole} />
          </div>
          <div className="md:hidden">
            <label className="sr-only" htmlFor="role-select">View as role</label>
            <select
              id="role-select"
              value={role}
              onChange={(e) => setRole(e.target.value as typeof role)}
              className="h-8 rounded-md border border-input bg-surface px-2 text-xs font-medium"
            >
              <option value="editor">Editor</option>
              <option value="account">Account Manager</option>
              <option value="finance">Finance</option>
              <option value="recruiter">Recruiter</option>
              <option value="sales">Sales</option>
            </select>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
