"use client";

import * as React from "react";

export type StatusTagVariant = string;

const statusStyles: Record<string, string> = {
  // Work states
  todo: "bg-secondary text-muted",
  in_progress: "bg-info/10 text-info border-info/25",
  client_review: "bg-waiting-on-client/10 text-waiting-on-client border-waiting-on-client/25",
  blocked: "bg-danger/10 text-danger border-danger/25",
  done: "bg-success/10 text-success border-success/25",

  // Waiting-on semantics
  "waiting-on-us": "bg-waiting-on-us/10 text-waiting-on-us border-waiting-on-us/25",
  "waiting-on-client": "bg-waiting-on-client/10 text-waiting-on-client border-waiting-on-client/25",
  overdue: "bg-danger/10 text-danger border-danger/25",

  // Finance
  sent: "bg-info/10 text-info border-info/25",
  paid: "bg-success/10 text-success border-success/25",
  draft: "bg-secondary text-muted",
  unpaid: "bg-danger/10 text-danger border-danger/25",

  // Hiring
  open: "bg-info/10 text-info border-info/25",
  filled: "bg-success/10 text-success border-success/25",
  paused: "bg-secondary text-muted",
  applied: "bg-secondary text-muted",
  screening: "bg-info/10 text-info border-info/25",
  interview: "bg-waiting-on-client/10 text-waiting-on-client border-waiting-on-client/25",
  offer: "bg-warning/10 text-warning border-warning/25",
  hired: "bg-success/10 text-success border-success/25",
  rejected: "bg-danger/10 text-danger border-danger/25",

  // Sales
  prospect: "bg-secondary text-muted",
  qualified: "bg-info/10 text-info border-info/25",
  proposal: "bg-waiting-on-client/10 text-waiting-on-client border-waiting-on-client/25",
  negotiation: "bg-warning/10 text-warning border-warning/25",
  won: "bg-success/10 text-success border-success/25",
  lost: "bg-danger/10 text-danger border-danger/25",

  neutral: "bg-secondary text-muted",
};

export interface StatusTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: StatusTagVariant;
  label?: string;
}

export function StatusTag({
  className,
  variant = "neutral",
  label,
  ...props
}: StatusTagProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border border-transparent px-2.5 py-0.5 text-caption font-medium uppercase tracking-wide whitespace-nowrap",
        statusStyles[variant] ?? statusStyles.neutral,
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" aria-hidden />
      {(label ?? variant).replace(/_/g, " ")}
    </span>
  );
}
