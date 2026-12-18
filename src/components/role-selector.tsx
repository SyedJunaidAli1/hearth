"use client";

import * as React from "react";
import { ROLE_LABELS, type Role } from "@/lib/data";

const ALL_ROLES: Role[] = ["editor", "account", "finance", "recruiter", "sales"];

export interface RoleSelectorProps {
  value: Role;
  onChange: (role: Role) => void;
}

export function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">View as</span>
      <div className="inline-flex rounded-lg border border-input bg-background shadow-sm">
        {ALL_ROLES.map((role) => (
          <button
            key={role}
            onClick={() => onChange(role)}
            className={[
              "px-3 py-1.5 text-xs font-medium rounded-md transition-colors border-transparent",
              value === role
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted",
            ].filter(Boolean).join(" ")}
          >
            {ROLE_LABELS[role]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function useSavedRole(defaultRole: Role = "editor"): [Role, (r: Role) => void] {
  const [role, setRole] = React.useState<Role>(defaultRole);
  React.useEffect(() => {
    const saved = localStorage.getItem("hearth-role") as Role | null;
    if (saved && ALL_ROLES.includes(saved)) setRole(saved);
  }, []);
  React.useEffect(() => {
    localStorage.setItem("hearth-role", role);
  }, [role]);
  return [role, setRole];
}
