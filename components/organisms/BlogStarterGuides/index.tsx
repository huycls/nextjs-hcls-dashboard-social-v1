import Link from "next/link";
import type { Article } from "@/lib/wp/articles";
import { buildArticleHref } from "@/lib/wp/article-routes";

export function BlogStarterGuides({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="starter-guides"
      className="mt-8 rounded-2xl bg-surface-elevated p-6 sm:p-12">
      <h2
        id="starter-guides"
        className="text-[28px] font-bold leading-tight tracking-[-0.026em] text-heading">
        New to AI? Start here
      </h2>
      <p className="mt-2 text-[17px]">Short guides that explain the basics.</p>

      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={buildArticleHref(article.slug)}
            className="group flex flex-col gap-1.5 border-t border-border pt-[18px]">
            <h3 className="text-[17px] font-semibold leading-snug text-heading underline-offset-4 group-hover:underline">
              {article.title}
            </h3>
            <p className="line-clamp-2 text-[15px] leading-relaxed">
              {article.excerpt}
            </p>
            <p className="pt-1 text-sm text-muted">{article.readTime}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
