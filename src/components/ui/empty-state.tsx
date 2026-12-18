"use client";

import * as React from "react";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  className,
  title,
  description,
  action,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={["flex flex-col items-center justify-center gap-4 text-center p-12", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-muted-foreground">
        {"—"}
      </div>
      {title && <h3 className="text-lg font-semibold">{title}</h3>}
      {description && <p className="text-small text-muted-foreground max-w-xs">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
