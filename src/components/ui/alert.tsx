"use client";

import * as React from "react";

export type AlertVariant = "default" | "destructive" | "info" | "success" | "warning";

const alertStyles: Record<AlertVariant, string> = {
  default: "bg-background text-foreground border-border",
  destructive: "bg-danger text-danger-foreground",
  info: "bg-info text-info-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
};

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
}

export function Alert({
  className,
  variant = "default",
  title,
  ...props
}: AlertProps) {
  return (
    <div
      role="alert"
      className={[
        "relative rounded-lg p-4 flex items-center gap-3 border",
        alertStyles[variant],
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    >
      {title && (
        <h3 className="text-sm font-semibold">{title}</h3>
      )}
      <div className="flex-1 text-small">{props.children}</div>
    </div>
  );
}
