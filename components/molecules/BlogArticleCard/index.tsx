import Image from "next/image";
import Link from "next/link";
import { BlogByline } from "@/components/molecules/BlogByline";
import { getPrimaryTopic } from "@/lib/blog/topics";
import { cn } from "@/lib/utils/tailwind-merge";
import type { Article } from "@/lib/wp/articles";
import { buildArticleHref } from "@/lib/wp/article-routes";

const cardClassName =
  "group overflow-hidden rounded-[14px] border border-border bg-surface transition hover:border-muted hover:shadow-[0_8px_24px_-12px_rgb(15_23_42/0.18)]";

const titleClassName =
  "text-pretty text-heading decoration-[1.5px] underline-offset-4 group-hover:underline";

function CardImage({
  article,
  className,
  sizes,
  eager,
}: {
  article: Article;
  className: string;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <div className={cn("relative bg-surface-elevated", className)}>
      {article.featuredImageUrl && (
        <Image
          src={article.featuredImageUrl}
          alt={article.featuredImageAlt ?? ""}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="object-cover"
        />
      )}
    </div>
  );
}

function TopicLabel({ article }: { article: Article }) {
  return (
    <span className="text-[13px] font-semibold text-primary">
      {getPrimaryTopic(article)?.label ?? article.category}
    </span>
  );
}

export function BlogArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={buildArticleHref(article.slug)}
      className={cn(cardClassName, "flex flex-col")}>
      <CardImage
        article={article}
        className="aspect-video"
        sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 360px"
      />
      <div className="flex flex-1 flex-col gap-2.5 px-6 pb-6 pt-[22px]">
        <TopicLabel article={article} />
        <h3
          className={cn(
            titleClassName,
            "text-[19px] font-semibold leading-snug tracking-[-0.016em]",
          )}>
          {article.title}
        </h3>
        <p className="line-clamp-2 text-[15px] leading-relaxed">
          {article.excerpt}
        </p>
        <div className="mt-auto pt-2.5">
          <BlogByline article={article} />
        </div>
      </div>
    </Link>
  );
}

export function BlogLeadCard({ article }: { article: Article }) {
  return (
    <Link
      href={buildArticleHref(article.slug)}
      className={cn(cardClassName, "grid lg:grid-cols-[1.15fr_1fr]")}>
      <CardImage
        article={article}
        className="aspect-video lg:aspect-auto lg:min-h-[400px]"
        sizes="(max-width: 1024px) 100vw, 610px"
        eager
      />
      <div className="flex flex-col justify-center gap-4 p-6 lg:px-12 lg:py-11">
        <TopicLabel article={article} />
        <h2
          className={cn(
            titleClassName,
            "text-[26px] font-bold leading-[1.18] tracking-[-0.03em] lg:text-[34px]",
          )}>
          {article.title}
        </h2>
        <p className="line-clamp-3 text-[17px] leading-relaxed">
          {article.excerpt}
        </p>
        <div className="pt-2">
          <BlogByline article={article} />
        </div>
      </div>
    </Link>
  );
}

export function BlogCompactCard({ article }: { article: Article }) {
  return (
    <Link
      href={buildArticleHref(article.slug)}
      className="group flex items-start gap-3.5">
      <CardImage
        article={article}
        className="aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg"
        sizes="80px"
      />
      <h3
        className={cn(
          titleClassName,
          "line-clamp-3 text-sm font-semibold leading-snug",
        )}>
        {article.title}
      </h3>
    </Link>
  );
}
