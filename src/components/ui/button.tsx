"use client";

import * as React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "button";

    const variants: Record<string, string> = {
      primary:
        "bg-primary text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
      secondary:
        "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
      ghost:
        "hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
      danger:
        "bg-danger text-danger-foreground hover:bg-danger/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    };

    const sizes: Record<string, string> = {
      sm: "px-3 py-1.5 text-small",
      md: "px-4 py-2 text-body",
      lg: "px-6 py-3 text-body",
    };

    return (
      <Comp
        ref={ref as any}
        className={[
          "inline-flex items-center justify-center rounded-md font-medium transition-colors whitespace-nowrap",
          variants[variant],
          sizes[size],
          className,
        ].filter(Boolean).join(" ")}
        {...(asChild ? {} : { type: "button" })}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
