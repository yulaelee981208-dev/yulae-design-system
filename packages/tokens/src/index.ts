// ============================================================
// @yulae/tokens — Design tokens extracted from Intelligence Hub
// ============================================================

// ---------- Color Palette ----------
export const colors = {
  // Semantic (CSS variable references — use in Tailwind classes)
  background: "var(--background)",
  foreground: "var(--foreground)",
  card: "var(--card)",
  cardForeground: "var(--card-foreground)",
  popover: "var(--popover)",
  popoverForeground: "var(--popover-foreground)",
  primary: "var(--primary)",
  primaryForeground: "var(--primary-foreground)",
  secondary: "var(--secondary)",
  secondaryForeground: "var(--secondary-foreground)",
  muted: "var(--muted)",
  mutedForeground: "var(--muted-foreground)",
  accent: "var(--accent)",
  accentForeground: "var(--accent-foreground)",
  destructive: "var(--destructive)",
  border: "var(--border)",
  input: "var(--input)",
  ring: "var(--ring)",

  // Brand accent colors (fixed hex values)
  blue: "#3b82f6",
  emerald: "#10b981",
  violet: "#8b5cf6",
  indigo: "#6366f1",
  amber: "#f59e0b",
  rose: "#f43f5e",
  cyan: "#06b6d4",
  orange: "#f97316",
  slate: "#64748b",
} as const;

// ---------- Category Colors ----------
export interface CategoryMeta {
  label_en: string;
  label_ja: string;
  color: string;
  icon: string;
}

export const categoryColors: Record<string, CategoryMeta> = {
  all:        { label_en: "All",        label_ja: "すべて",       color: "#64748b", icon: "grid" },
  business:   { label_en: "Business",   label_ja: "ビジネス",     color: "#3b82f6", icon: "briefcase" },
  economy:    { label_en: "Economy",    label_ja: "経済",         color: "#10b981", icon: "trending-up" },
  tech:       { label_en: "Technology", label_ja: "テクノロジー", color: "#8b5cf6", icon: "cpu" },
  ai:         { label_en: "AI",         label_ja: "AI",           color: "#6366f1", icon: "brain" },
  finance:    { label_en: "Finance",    label_ja: "金融",         color: "#f59e0b", icon: "dollar-sign" },
  stocks:     { label_en: "Stocks",     label_ja: "株式",         color: "#f43f5e", icon: "bar-chart-2" },
  forex:      { label_en: "Forex",      label_ja: "為替",         color: "#06b6d4", icon: "repeat" },
  management: { label_en: "Management", label_ja: "経営",         color: "#f97316", icon: "users" },
};

export const sentimentColors = {
  positive: "#10b981",
  negative: "#f43f5e",
  neutral: "#94a3b8",
} as const;

// ---------- Typography ----------
export const fonts = {
  sans: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  mono: "var(--font-geist-mono), ui-monospace, monospace",
} as const;

export const fontSizes = {
  "2xs": "10px",   // text-[10px]
  xs: "12px",      // text-xs
  sm: "14px",      // text-sm
  base: "16px",    // text-base
  lg: "18px",      // text-lg
  xl: "20px",      // text-xl
  "2xl": "24px",   // text-2xl
} as const;

// ---------- Spacing ----------
export const spacing = {
  0: "0",
  0.5: "2px",
  1: "4px",
  1.5: "6px",
  2: "8px",
  2.5: "10px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
} as const;

// ---------- Border Radius ----------
export const radii = {
  sm: "calc(0.625rem * 0.6)",   // ~6px
  md: "calc(0.625rem * 0.8)",   // ~8px
  DEFAULT: "0.625rem",          // 10px
  lg: "0.625rem",               // 10px
  xl: "calc(0.625rem * 1.4)",   // ~14px
  "2xl": "calc(0.625rem * 1.8)", // ~18px
  "3xl": "calc(0.625rem * 2.2)", // ~22px
  full: "9999px",
} as const;

// ---------- Breakpoints ----------
export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// ---------- Shadows ----------
export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
} as const;

// ---------- Z-Index ----------
export const zIndex = {
  dropdown: 50,
  sticky: 50,
  modal: 50,
  tooltip: 50,
} as const;

// ---------- Transitions ----------
export const transitions = {
  fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
  DEFAULT: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
} as const;
