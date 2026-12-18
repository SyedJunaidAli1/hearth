"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PART_LABELS, PART_PATHS, ALL_PARTS, ROLE_PARTS, ROLE_LABELS } from "@/lib/data";
import { RoleSelector, useSavedRole } from "@/components/role-selector";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_ITEMS = [
  { key: "projects", label: "Projects", path: "/projects", icon: "⎋" },
  { key: "clients", label: "Clients", path: "/clients", icon: "👥" },
  { key: "finance", label: "Finance", path: "/finance", icon: "💰" },
  { key: "hiring", label: "Hiring", path: "/hiring", icon: "🧑‍💼" },
  { key: "sales", label: "Sales", path: "/sales", icon: "📈" },
];

export function Navbar() {
  const pathname = usePathname();
  const [role, setRole] = useSavedRole("editor");
  const allowed = new Set(ROLE_PARTS[role]);

  const visibleItems = NAV_ITEMS.filter((i) => allowed.has(i.key));

  return (
    <nav className="sticky top-0 z-40 border-b border-background bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-3 lg:p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
            H
          </div>
          <div>
            <div className="font-bold text-base tracking-tight">Hearth</div>
            <div className="text-xs text-muted-foreground">Five apps · One home</div>
          </div>
        </div>

        <div className="flex-1 lg:flex-1 lg:flex-row lg:items-center lg:gap-2 overflow-x-auto lg:overflow-visible lg:pb-0 pb-2 scrollbar-hide">
          {visibleItems.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.key}
                href={item.path}
                className={[
                  "flex flex-col items-center justify-center gap-1.5 px-3 py-2 rounded-md text-small font-medium transition-colors min-w-[88px] lg:min-w-auto lg:flex-row lg:gap-2 lg:px-4",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                ].filter(Boolean).join(" ")}
              >
                <span className="text-sm">{item.icon}</span>
                <span className="lg:block">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 lg:ml-auto">
          <ThemeToggle />
          <RoleSelector value={role} onChange={setRole} />
        </div>
      </div>
      {/* Role hint bar */}
      <div className="bg-secondary border-y border-border px-4 py-2 flex items-center justify-between text-xs font-medium">
        <span>
          Showing {visibleItems.length} of {NAV_ITEMS.length} parts for{" "}
          <span className="font-bold">{ROLE_LABELS[role]}</span>
        </span>
        <button
          onClick={() => {}}
          className="text-primary hover:underline"
        >
          Change role
        </button>
      </div>
    </nav>
  );
}
