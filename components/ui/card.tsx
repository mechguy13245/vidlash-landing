import { forwardRef, type HTMLAttributes } from "react";
const classes = (base: string, extra?: string) =>
  [base, extra].filter(Boolean).join(" ");
const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={classes("pricing-card", className)} {...props} />
  ),
);
const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={classes("pricing-card-header", className)}
      {...props}
    />
  ),
);
const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={classes("pricing-card-content", className)}
      {...props}
    />
  ),
);
Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardContent.displayName = "CardContent";
export { Card, CardHeader, CardContent };
