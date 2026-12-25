import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleTemplate } from "@/components/templates/blog-article";
import { isReservedArticleSlug } from "@/lib/wp/article-routes";
import {
  getArticleFromSnapshot,
  getSnapshotArticleSlugs,
} from "@/lib/wp/articles-snapshot";
// import {
//   getArticleBySlug,
//   getArticleSlugs,
// } from "@/lib/wp/articles";

type ArticleDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  // const slugs = await getArticleSlugs();
  const slugs = getSnapshotArticleSlugs();

  return slugs
    .filter((slug) => !isReservedArticleSlug(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (isReservedArticleSlug(slug)) {
    return { title: "Page not found — Avispark" };
  }

  // const article = await getArticleBySlug(slug);
  const article = getArticleFromSnapshot(slug);

  if (!article) {
    return { title: "Article not found — Avispark" };
  }

  return {
    title: `${article.title} — Avispark`,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: article.featuredImageUrl ? [article.featuredImageUrl] : undefined,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;

  if (isReservedArticleSlug(slug)) {
    notFound();
  }

  // const article = await getArticleBySlug(slug);
  const article = getArticleFromSnapshot(slug);

  if (!article) {
    notFound();
  }

  return <BlogArticleTemplate article={article} />;
}
