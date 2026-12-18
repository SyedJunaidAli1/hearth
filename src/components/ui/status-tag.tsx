"use client";

import * as React from "react";

export type StatusTagVariant = string;

const statusStyles: Record<string, string> = {
  todo: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  in_progress: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  client_review:
    "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300",
  blocked: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  done: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",

  "waiting-on-us":
    "bg-info/10 text-info dark:bg-info/20 dark:text-info border border-info/20",
  "waiting-on-client":
    "bg-accent/10 text-accent dark:bg-accent/20 dark:text-accent-foreground border border-accent/20",
  overdue: "bg-danger/10 text-danger dark:bg-danger/20 dark:text-danger border border-danger/20",
  sent: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  draft: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  open: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  filled: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  paused: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  interview: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300",
  screening: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  applied: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  offer: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  rejected: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  hired: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  neutral: "bg-secondary text-secondary-foreground",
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
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-caption font-medium border",
        statusStyles[variant],
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    >
      {label}
    </span>
  );
}
