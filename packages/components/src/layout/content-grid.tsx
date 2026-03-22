"use client";

import * as React from "react";
import { cn } from "../utils";

interface ContentGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Column count at each breakpoint: 1 → sm:2 → lg:3 → xl:4 */
  columns?: "auto" | 1 | 2 | 3 | 4;
}

const colClasses: Record<string, string> = {
  auto: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  "1": "grid-cols-1",
  "2": "grid-cols-1 sm:grid-cols-2",
  "3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

const ContentGrid = React.forwardRef<HTMLDivElement, ContentGridProps>(
  ({ className, columns = "auto", ...props }, ref) => (
    <div
      ref={ref}
      className={cn("grid gap-4", colClasses[String(columns)], className)}
      {...props}
    />
  )
);
ContentGrid.displayName = "ContentGrid";

export { ContentGrid };
