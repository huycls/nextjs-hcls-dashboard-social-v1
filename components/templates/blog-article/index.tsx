import Image from "next/image";
import Link from "next/link";
import { ArticleShare } from "@/components/molecules/ArticleShare";
import { ArticleToc } from "@/components/molecules/ArticleToc";
import { BlogArticleCard } from "@/components/molecules/BlogArticleCard";
import { BlogByline } from "@/components/molecules/BlogByline";
import { getRelatedArticles } from "@/lib/blog/articles";
import { getArticleSubtitle, prepareArticleContent } from "@/lib/blog/content";
import { buildBlogHref } from "@/lib/blog/routes";
import { getPrimaryTopic } from "@/lib/blog/topics";
import { cn } from "@/lib/utils/tailwind-merge";
import type { Article } from "@/lib/wp/articles";

export function BlogArticleTemplate({ article }: { article: Article }) {
  const topic = getPrimaryTopic(article);
  const related = getRelatedArticles(article);
  const { html, toc } = prepareArticleContent(article.contentHtml ?? "");
  const subtitle = getArticleSubtitle(article.excerpt, html);
  const hasToc = toc.length > 1;

  return (
    <div
      data-scope="blog"
      className="bg-background pb-24 pt-10 text-foreground sm:pt-14">
      <article>
        <header className="px-5 sm:px-8">
          <div className="mx-auto max-w-[680px]">
            <nav
              aria-label="Breadcrumb"
              className="flex gap-2.5 text-sm text-muted">
              <Link
                href={buildBlogHref()}
                className="py-1.5 transition hover:text-heading">
                Blog
              </Link>
              <span
                aria-hidden
                className="py-1.5">
                /
              </span>
              <Link
                href={buildBlogHref(
                  topic
                    ? { topic: topic.slug }
                    : { category: article.categorySlug },
                )}
                className="py-1.5 font-semibold text-primary">
                {topic?.label ?? article.category}
              </Link>
            </nav>

            <h1 className="mt-3 text-pretty text-[32px] font-bold leading-[1.14] tracking-[-0.033em] text-heading sm:text-[42px]">
              {article.title}
            </h1>
            {subtitle && (
              <p className="mt-4 text-xl leading-normal text-muted">
                {subtitle}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-border py-3.5">
              <BlogByline
                article={article}
                variant="stacked"
              />
              <ArticleShare title={article.title} />
            </div>
          </div>

          {article.featuredImageUrl && (
            <div className="relative mx-auto mt-10 aspect-video max-w-[1000px] overflow-hidden rounded-2xl bg-surface-elevated">
              <Image
                src={article.featuredImageUrl}
                alt={article.featuredImageAlt ?? ""}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1064px) 100vw, 1000px"
                className="object-cover"
              />
            </div>
          )}
        </header>

        <div
          className={cn(
            "mx-auto mt-14 grid max-w-[1200px] gap-8 px-5 sm:px-8 lg:justify-between",
            hasToc
              ? "grid-cols-[minmax(0,680px)] justify-center lg:grid-cols-[172px_minmax(0,680px)_172px]"
              : "grid-cols-[minmax(0,680px)] justify-center lg:justify-center",
          )}>
          {hasToc && <ArticleToc items={toc} />}
          {html ? (
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <p>This article has no content yet.</p>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section
          aria-labelledby="keep-reading"
          className="mx-auto mt-20 max-w-[1200px] px-5 sm:px-8">
          <div className="border-t border-border pt-12">
            <h2
              id="keep-reading"
              className="text-[28px] font-bold leading-tight tracking-[-0.026em] text-heading">
              Keep reading
            </h2>
            <div className="mt-7 grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-8">
              {related.map((item) => (
                <BlogArticleCard
                  key={item.slug}
                  article={item}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
