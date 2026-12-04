import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  indicatorClassName?: string;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, indicatorClassName, ...props }, ref) => {
    const safeVal = Math.max(0, Math.min(100, value));
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeVal}
        className={cn("relative h-3 w-full overflow-hidden rounded-full bg-[#E6E0D3]", className)}
        {...props}
      >
        <div
          className={cn("h-full rounded-full bg-[#1B4332] transition-all duration-300", indicatorClassName)}
          style={{ width: `${safeVal}%` }}
        />
      </div>
    );
  }
);
Progress.displayName = "Progress";
