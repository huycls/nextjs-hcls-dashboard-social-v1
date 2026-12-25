import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import {
  BlogArticleCard,
  BlogLeadCard,
} from "@/components/molecules/BlogArticleCard";
import { BlogPagination } from "@/components/molecules/BlogPagination";
import { BlogStarterGuides } from "@/components/organisms/BlogStarterGuides";
import { getBlogPage, getStarterGuides } from "@/lib/blog/articles";
import { BLOG_DESCRIPTION, BLOG_NAME } from "@/lib/blog/config";
import { buildBlogHref, type BlogQuery } from "@/lib/blog/routes";
import { BLOG_TOPICS } from "@/lib/blog/topics";
import { BLOG_INDEX_PATH } from "@/lib/site-config";
import { cn } from "@/lib/utils/tailwind-merge";

const filters = [{ slug: undefined, label: "All" }, ...BLOG_TOPICS];

export function BlogIndexTemplate({ query }: { query: BlogQuery }) {
  const { lead, articles, page, totalPages } = getBlogPage(query);
  const { category, topic, q } = query;

  return (
    <div
      data-scope="blog"
      className="bg-background text-foreground">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 pb-24 pt-12 sm:px-8 sm:pt-[72px]">
        <div>
          <h1 className="text-[36px] font-bold leading-[1.08] tracking-[-0.038em] text-heading sm:text-[52px]">
            The {BLOG_NAME} blog
          </h1>
          <p className="mt-3.5 max-w-[56ch] text-lg leading-normal sm:text-xl">
            {BLOG_DESCRIPTION}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <nav
            aria-label="Topics"
            className="flex flex-wrap gap-2">
            {filters.map(({ slug, label }) => {
              const isActive = topic === slug;
              return (
                <Link
                  key={label}
                  href={buildBlogHref({ category, topic: slug })}
                  scroll={false}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-[10px] border border-border px-4 text-[15px] font-medium transition hover:border-muted",
                    isActive && "border-heading bg-heading text-background",
                  )}>
                  {label}
                </Link>
              );
            })}
          </nav>

          <Form
            action={BLOG_INDEX_PATH}
            scroll={false}
            role="search"
            className="relative w-full md:w-[260px]">
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
            />
            <input
              key={q}
              type="search"
              name="q"
              defaultValue={q}
              maxLength={100}
              aria-label="Search articles"
              placeholder="Search articles"
              className="h-11 w-full rounded-[10px] border border-border bg-surface pl-[42px] pr-4 text-[15px] text-heading placeholder:text-muted"
            />
          </Form>
        </div>

        <section
          aria-label="Articles"
          className="flex flex-col gap-8">
          {lead && <BlogLeadCard article={lead} />}

          {articles.length > 0 && (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-8">
              {articles.map((article) => (
                <BlogArticleCard
                  key={article.slug}
                  article={article}
                />
              ))}
            </div>
          )}

          {!lead && articles.length === 0 && (
            <p className="py-6 text-[17px]">
              {q ? `No articles match “${q}”. ` : "No articles here yet. "}
              <Link
                href={buildBlogHref()}
                className="font-medium text-primary underline underline-offset-4">
                View all articles
              </Link>
            </p>
          )}

          <BlogPagination
            query={query}
            page={page}
            totalPages={totalPages}
          />
        </section>

        <BlogStarterGuides articles={getStarterGuides()} />
      </div>
    </div>
  );
}
