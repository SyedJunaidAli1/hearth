"use client";

import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={[
        "rounded-xl border border-background bg-background shadow-sm",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      className={["flex flex-col space-y-1.5 p-6", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3
      className={[
        "text-2xl font-semibold leading-none tracking-tight",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export interface CardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}
export function CardDescription({
  className,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      className={["text-small text-muted-foreground", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}
export function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div className={["p-6 pt-0", className].filter(Boolean).join(" ")} {...props} />
  );
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      className={["flex items-center p-6 pt-0", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
