import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground dark:text-[#1d2e05]",
        lime:
          "border-[#A3E60D]/70 bg-[#F2FBE0] text-[#35530e] dark:border-[#A3E60D]/50 dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]",
        secondary:
          "border-border bg-secondary text-secondary-foreground",
        outline:
          "border-border text-muted-foreground bg-background",
        dark:
          "border-white/15 bg-white/10 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
