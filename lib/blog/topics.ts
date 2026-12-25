import type { Article } from "@/lib/wp/articles";

/**
 * Chủ đề con, suy ra từ tiêu đề bài vì WordPress chưa gắn tag.
 * Thứ tự quyết định nhãn chính của bài: chủ đề hẹp đứng trước chủ đề rộng.
 * Mẫu khớp cả tiếng Anh lẫn tiếng Việt.
 */
const TOPICS = [
  { slug: "chatbots", label: "Chatbots", pattern: /chatbot/i },
  { slug: "mcp", label: "MCP", pattern: /\bmcp\b/i },
  { slug: "ai-agents", label: "AI Agents", pattern: /\bai agents?\b/i },
  { slug: "marketing", label: "Marketing", pattern: /marketing/i },
  {
    slug: "automation",
    label: "Automation",
    pattern: /automation|automat(e|ed|ing)\b|\brpa\b|\bn8n\b|tự động h(óa|oá)/i,
  },
] as const;

/** Thứ tự hiển thị trên thanh lọc. */
const FILTER_ORDER = [
  "ai-agents",
  "automation",
  "marketing",
  "chatbots",
  "mcp",
];

export type BlogTopic = { slug: string; label: string };

export const BLOG_TOPICS: BlogTopic[] = FILTER_ORDER.flatMap((slug) =>
  TOPICS.filter((topic) => topic.slug === slug).map(({ slug, label }) => ({
    slug,
    label,
  })),
);

export function matchesTopic(article: Article, topicSlug: string): boolean {
  const topic = TOPICS.find((item) => item.slug === topicSlug);
  return topic ? topic.pattern.test(article.title.normalize("NFC")) : false;
}

export function getPrimaryTopic(article: Article): BlogTopic | null {
  const title = article.title.normalize("NFC");
  const topic = TOPICS.find((item) => item.pattern.test(title));
  return topic ? { slug: topic.slug, label: topic.label } : null;
}
