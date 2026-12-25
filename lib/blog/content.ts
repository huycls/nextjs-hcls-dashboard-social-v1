import { stripHtml } from "@/lib/wp/utils";

export type TocItem = { id: string; label: string };

/** Gắn id cho từng <h2> và trả về mục lục tương ứng. */
export function prepareArticleContent(contentHtml: string): {
  html: string;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];

  const html = contentHtml.replace(
    /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi,
    (match, attributes: string, inner: string) => {
      const label = stripHtml(inner);
      if (!label) return match;

      const id = `section-${toc.length + 1}`;
      toc.push({ id, label });
      const otherAttributes = attributes.replace(/\sid="[^"]*"/i, "");
      return `<h2 id="${id}"${otherAttributes}>${inner}</h2>`;
    },
  );

  return { html, toc };
}

/** Tóm tắt WordPress tự sinh chỉ lặp lại đoạn mở đầu, nên không dùng làm phụ đề. */
export function getArticleSubtitle(
  excerpt: string,
  contentHtml: string,
): string | null {
  const normalize = (text: string) => stripHtml(text).replace(/\s+/g, "");
  const start = normalize(excerpt).slice(0, 40);

  if (!start || normalize(contentHtml).slice(0, 1500).includes(start)) {
    return null;
  }
  return excerpt;
}
