import type { Article } from "@/lib/wp/articles";
import { readArticlesSnapshot } from "@/lib/wp/articles-snapshot";
import { BLOG_POSTS_PER_PAGE, STARTER_GUIDE_SLUGS } from "./config";
import type { BlogQuery } from "./routes";
import { getPrimaryTopic, matchesTopic } from "./topics";

export type BlogPage = {
  /** Bài nổi bật, chỉ có ở trang 1 và khi không tìm kiếm. */
  lead: Article | null;
  articles: Article[];
  page: number;
  totalPages: number;
};

function getSortedArticles(): Article[] {
  return [...readArticlesSnapshot()].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

function matchesSearch(article: Article, q: string): boolean {
  const haystack = `${article.title} ${article.excerpt}`
    .normalize("NFC")
    .toLowerCase();
  return haystack.includes(q.normalize("NFC").toLowerCase());
}

export function getBlogPage({
  category,
  topic,
  q,
  page = 1,
}: BlogQuery): BlogPage {
  const matches = getSortedArticles().filter(
    (article) =>
      (!category || article.categorySlug === category) &&
      (!topic || matchesTopic(article, topic)) &&
      (!q || matchesSearch(article, q)),
  );

  const lead = q ? null : (matches[0] ?? null);
  const rest = lead ? matches.slice(1) : matches;
  const totalPages = Math.max(1, Math.ceil(rest.length / BLOG_POSTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const offset = (safePage - 1) * BLOG_POSTS_PER_PAGE;

  return {
    lead: safePage === 1 ? lead : null,
    articles: rest.slice(offset, offset + BLOG_POSTS_PER_PAGE),
    page: safePage,
    totalPages,
  };
}

export function getStarterGuides(): Article[] {
  const articles = readArticlesSnapshot();
  return STARTER_GUIDE_SLUGS.flatMap(
    (slug) => articles.find((article) => article.slug === slug) ?? [],
  );
}

/** Ưu tiên bài cùng chủ đề, thiếu thì lấy bài mới nhất. */
export function getRelatedArticles(current: Article, limit = 3): Article[] {
  const topic = getPrimaryTopic(current);
  const others = getSortedArticles().filter(
    ({ slug }) => slug !== current.slug,
  );
  const related = topic
    ? others.filter((article) => matchesTopic(article, topic.slug))
    : [];

  return [...new Set([...related, ...others])].slice(0, limit);
}

/** "July 5, 2026" → "Jul 5, 2026" */
export function formatShortDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
