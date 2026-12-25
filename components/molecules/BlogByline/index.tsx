import type { Article } from "@/lib/wp/articles";
import { BlogLogo } from "@/components/atoms/BlogLogo";
import { formatShortDate } from "@/lib/blog/articles";
import { BLOG_NAME } from "@/lib/blog/config";

type BlogBylineProps = {
  article: Pick<Article, "date" | "readTime">;
  /** `stacked`: đầu bài viết. `inline`: trong thẻ bài. */
  variant?: "inline" | "stacked";
};

export function BlogByline({ article, variant = "inline" }: BlogBylineProps) {
  const meta = `${formatShortDate(article.date)} · ${article.readTime}`;

  if (variant === "stacked") {
    return (
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface-elevated">
          <BlogLogo className="h-[26px] w-[30px]" />
        </span>
        <div className="leading-snug">
          <p className="text-[15px] font-semibold text-heading">{BLOG_NAME}</p>
          <p className="text-sm text-muted">{meta}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 text-sm leading-snug text-muted">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface-elevated">
        <BlogLogo className="h-[17px] w-[19px]" />
      </span>
      <span>
        <span className="font-medium text-heading">{BLOG_NAME}</span> · {meta}
      </span>
    </div>
  );
}
