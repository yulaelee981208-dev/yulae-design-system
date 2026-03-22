"use client";

import * as React from "react";
import { cn } from "../utils";

// ---------- NavbarRoot ----------
interface NavbarRootProps extends React.HTMLAttributes<HTMLElement> {
  blur?: boolean;
}

const NavbarRoot = React.forwardRef<HTMLElement, NavbarRootProps>(
  ({ className, blur = true, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/50 bg-background/80",
        blur && "backdrop-blur-md",
        className
      )}
      {...props}
    />
  )
);
NavbarRoot.displayName = "NavbarRoot";

// ---------- NavbarContainer ----------
const NavbarContainer = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "max-w-screen-xl mx-auto px-4 h-14 flex items-center gap-3",
      className
    )}
    {...props}
  />
);

// ---------- NavbarBrand ----------
const NavbarBrand = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex items-center gap-2 shrink-0", className)}
    {...props}
  />
);

// ---------- NavbarActions ----------
const NavbarActions = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex items-center gap-1 shrink-0", className)}
    {...props}
  />
);

// ---------- NavbarMobileMenu ----------
const NavbarMobileMenu = ({
  className,
  open,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { open: boolean }) =>
  open ? (
    <div
      className={cn(
        "sm:hidden border-t border-border/50 bg-background/95 backdrop-blur-md px-4 py-3 flex flex-col gap-3",
        className
      )}
      {...props}
    />
  ) : null;

export {
  NavbarRoot,
  NavbarContainer,
  NavbarBrand,
  NavbarActions,
  NavbarMobileMenu,
};
