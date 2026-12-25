import type { Metadata } from "next";
import { BlogIndexTemplate } from "@/components/templates/blog-index";
import { BLOG_DESCRIPTION } from "@/lib/blog/config";
import { parseBlogQuery, type RawSearchParams } from "@/lib/blog/routes";

export const metadata: Metadata = {
  title: "Blog — Avispark",
  description: BLOG_DESCRIPTION,
};

/** Chỉ dùng khi bật dịch vụ; khi tắt, next.config.ts chuyển /articles về trang chủ. */
export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return <BlogIndexTemplate query={parseBlogQuery(await searchParams)} />;
}
