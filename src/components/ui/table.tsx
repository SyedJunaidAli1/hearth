"use client";

import * as React from "react";

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {}

export function Table({ className, ...props }: TableProps) {
  return (
    <div className={["w-full overflow-auto rounded-lg border border-border bg-surface", className]
      .filter(Boolean)
      .join(" ")}>
      <table
        className="w-full caption-bottom text-small"
        {...props}
      />
    </div>
  );
}

export interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {}
export function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <thead
      className={["bg-background/60 border-b border-border", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {}
export function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody className={["bg-surface divide-y divide-border", className]
      .filter(Boolean)
      .join(" ")}
      {...props}
    />
  );
}

export interface TableFooterProps extends React.HTMLAttributes<HTMLTableSectionElement> {}
export function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      className={["bg-background border-t border-border font-medium", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {}
export function TableRow({ className, ...props }: TableRowProps) {
  return (
    <tr
      className={[
        "border-b border-border transition-colors last:border-0 hover:bg-background/60 data-[state=selected]:bg-secondary",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export interface TableHeadProps extends React.HTMLAttributes<HTMLTableCellElement> {}
export function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      className={[
        "h-10 px-4 text-left align-middle font-medium text-muted-foreground text-caption uppercase tracking-wider",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export interface TableCellProps extends React.HTMLAttributes<HTMLTableCellElement> {}
export function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      className={["px-4 py-3 align-middle", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export interface TableCaptionProps extends React.HTMLAttributes<HTMLTableCaptionElement> {}
export function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      className={["mt-4 text-small text-muted-foreground", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
