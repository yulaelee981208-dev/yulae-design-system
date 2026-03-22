"use client";

import * as React from "react";
import { cn } from "../utils";

export interface ArticleCardData {
  id: string;
  title: string;
  summary?: string;
  url: string;
  imageUrl?: string;
  category: string;
  categoryColor: string;
  categoryLabel: string;
  tags?: string[];
  sourceName?: string;
  publishedAt: string;
  relevanceScore?: number;
  sentiment?: string;
  isFeatured?: boolean;
}

interface ArticleCardProps {
  article: ArticleCardData;
  onClick?: (article: ArticleCardData) => void;
  renderFooter?: (article: ArticleCardData) => React.ReactNode;
  className?: string;
}

const ArticleCard = React.memo(
  ({ article, onClick, renderFooter, className }: ArticleCardProps) => {
    const color = article.categoryColor;

    return (
      <article
        className={cn(
          "group relative flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden hover:border-border hover:shadow-lg transition-all duration-200",
          className
        )}
      >
        {/* Thumbnail */}
        {article.imageUrl ? (
          <img
            src={article.imageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-32 object-cover"
          />
        ) : (
          <div
            className="w-full h-32 flex items-center justify-center text-3xl rounded-t-xl"
            style={{ backgroundColor: `${color}18` }}
          >
            {article.categoryLabel.slice(0, 2)}
          </div>
        )}

        {/* Color bar */}
        <div
          className="h-0.5"
          style={{
            background: `linear-gradient(to right, ${color}, ${color}44)`,
            opacity: 0.7 + (article.relevanceScore ?? 50) / 333,
          }}
        />

        {/* Content */}
        <div className="flex flex-col flex-1 p-4 gap-3">
          {/* Category badge */}
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
              style={{ backgroundColor: `${color}22`, color }}
            >
              {article.categoryLabel}
            </span>
            {article.isFeatured && (
              <span className="text-amber-400 text-xs">★</span>
            )}
          </div>

          {/* Title */}
          <h3
            className="text-sm font-semibold leading-snug line-clamp-3 group-hover:text-blue-500 transition-colors cursor-pointer"
            onClick={() => onClick?.(article)}
          >
            {article.title}
          </h3>

          {/* Summary */}
          {article.summary && (
            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
              {article.summary}
            </p>
          )}

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] bg-muted/60 text-muted-foreground px-1.5 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between gap-2">
            <span className="text-[11px] text-muted-foreground truncate">
              {article.sourceName}
            </span>
            {renderFooter?.(article)}
          </div>
        </div>
      </article>
    );
  }
);
ArticleCard.displayName = "ArticleCard";

export { ArticleCard };
