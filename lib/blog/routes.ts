import { WP_CATEGORY_NAV } from "@/lib/wp/categoryNav";
import { BLOG_INDEX_PATH } from "@/lib/site-config";
import { BLOG_TOPICS } from "./topics";

export type BlogQuery = {
  category?: string;
  topic?: string;
  q?: string;
  page?: number;
};

export type RawSearchParams = Record<string, string | string[] | undefined>;

const MAX_QUERY_LENGTH = 100;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

/** Đọc query string; giá trị lạ được coi như không có. */
export function parseBlogQuery(params: RawSearchParams): BlogQuery {
  const category = first(params.category);
  const topic = first(params.topic);
  const page = Math.floor(Number(first(params.page)));

  return {
    category: WP_CATEGORY_NAV.some((item) => item.slug === category)
      ? category
      : undefined,
    topic: BLOG_TOPICS.some((item) => item.slug === topic) ? topic : undefined,
    q: first(params.q).slice(0, MAX_QUERY_LENGTH) || undefined,
    page: page > 1 ? page : 1,
  };
}

export function buildBlogHref(query: BlogQuery = {}): string {
  const params = new URLSearchParams();

  if (query.category) params.set("category", query.category);
  if (query.topic) params.set("topic", query.topic);
  if (query.q) params.set("q", query.q);
  if (query.page && query.page > 1) params.set("page", String(query.page));

  const search = params.toString();
  return search ? `${BLOG_INDEX_PATH}?${search}` : BLOG_INDEX_PATH;
}
