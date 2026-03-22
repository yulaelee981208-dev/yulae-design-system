"use client";

import * as React from "react";

// Re-export next-themes ThemeProvider with our defaults
// Usage: import { ThemeProvider } from "@yulae/components"
export { ThemeProvider, useTheme } from "next-themes";

// Default props for consistency:
// <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
