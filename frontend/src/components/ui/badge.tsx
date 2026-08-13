import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
        critical: "border-red-500/30 bg-red-500/10 text-red-400",
        high: "border-orange-500/30 bg-orange-500/10 text-orange-400",
        medium: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
        low: "border-green-500/30 bg-green-500/10 text-green-400",
        secondary: "border-slate-600 bg-slate-800 text-slate-300",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
