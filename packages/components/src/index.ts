// ============================================================
// @yulae/components — Shared component library
// ============================================================

// Utility
export { cn } from "./utils";

// UI Primitives
export { Button, buttonVariants, type ButtonProps } from "./ui/button";
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./ui/card";
export { Badge, badgeVariants, type BadgeProps } from "./ui/badge";
export { Input } from "./ui/input";
export { Skeleton } from "./ui/skeleton";
export { Separator } from "./ui/separator";

// Layout
export {
  NavbarRoot,
  NavbarContainer,
  NavbarBrand,
  NavbarActions,
  NavbarMobileMenu,
} from "./layout/navbar";
export { ContentGrid } from "./layout/content-grid";

// Feed
export { CategoryFilter, type CategoryItem } from "./feed/category-filter";
export { ArticleCard, type ArticleCardData } from "./feed/article-card";

// Providers
export { ThemeProvider, useTheme } from "./providers/theme-provider";
export {
  LanguageProvider,
  useLanguage,
  type Language,
} from "./providers/language-provider";
