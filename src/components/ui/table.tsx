"use client";

import * as React from "react";

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {}

export function Table({ className, ...props }: TableProps) {
  return (
    <div className={["w-full overflow-auto rounded-md border", className]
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
      className={["bg-background/[50] dark:bg-background/10", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {}
export function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody className={["bg-background divide-y divide-border", className]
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
        "border-b border-background transition-colors hover:bg-muted/40 data-[state=selected]:bg-muted",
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
        "h-12 px-4 text-left align-middle font-medium text-muted-foreground",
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
      className={["p-4 align-middle", className].filter(Boolean).join(" ")}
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
