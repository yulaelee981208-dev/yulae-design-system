"use client";

import * as React from "react";
import { cn } from "../utils";

// ---------- Card ----------
interface CardProps extends React.ComponentProps<"div"> {
  size?: "default" | "sm";
}

const Card = ({ className, size = "default", ...props }: CardProps) => (
  <div
    data-slot="card"
    data-size={size}
    className={cn(
      "group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3",
      className
    )}
    {...props}
  />
);

// ---------- CardHeader ----------
const CardHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="card-header"
    className={cn(
      "flex flex-col gap-1.5 px-5 has-data-[slot=card-action]:flex-row has-data-[slot=card-action]:items-center",
      className
    )}
    {...props}
  />
);

// ---------- CardTitle ----------
const CardTitle = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="card-title"
    className={cn("leading-none font-semibold", className)}
    {...props}
  />
);

// ---------- CardDescription ----------
const CardDescription = ({
  className,
  ...props
}: React.ComponentProps<"div">) => (
  <div
    data-slot="card-description"
    className={cn("text-muted-foreground text-sm", className)}
    {...props}
  />
);

// ---------- CardContent ----------
const CardContent = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="card-content"
    className={cn("px-5", className)}
    {...props}
  />
);

// ---------- CardFooter ----------
const CardFooter = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="card-footer"
    className={cn(
      "flex items-center px-5 py-4 has-data-[slot=card-action]:flex-row has-data-[slot=card-action]:items-center",
      className
    )}
    {...props}
  />
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
