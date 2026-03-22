"use client";

import * as React from "react";
import { cn } from "../utils";

export interface CategoryItem {
  id: string;
  label: string;
  color: string;
  count?: number;
}

interface CategoryFilterProps {
  categories: CategoryItem[];
  active: string;
  onSelect: (id: string) => void;
  className?: string;
}

const CategoryFilter = ({
  categories,
  active,
  onSelect,
  className,
}: CategoryFilterProps) => (
  <div
    className={cn("flex gap-2 overflow-x-auto pb-2 scrollbar-none", className)}
  >
    {categories.map((cat) => {
      const isActive = cat.id === active;
      return (
        <button
          key={cat.id}
          type="button"
          onPointerUp={() => onSelect(cat.id)}
          className={cn(
            "shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer select-none active:scale-95",
            isActive
              ? "text-white shadow-sm"
              : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
          style={
            isActive
              ? {
                  backgroundColor: cat.color,
                  touchAction: "manipulation",
                  minHeight: "44px",
                }
              : { touchAction: "manipulation", minHeight: "44px" }
          }
        >
          {cat.label}
          {cat.count !== undefined && (
            <span
              className={cn(
                "text-[10px] rounded-full px-1.5 py-0.5",
                isActive ? "bg-white/20" : "bg-muted-foreground/20"
              )}
            >
              {cat.count}
            </span>
          )}
        </button>
      );
    })}
  </div>
);

export { CategoryFilter };
