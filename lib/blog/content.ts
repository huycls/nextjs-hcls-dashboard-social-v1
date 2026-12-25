import { stripHtml } from "@/lib/wp/utils";

export type TocItem = { id: string; label: string };

const BOLD_PARAGRAPH =
  /<p\b[^>]*>((?:\s|<(?:span|strong|b)\b[^>]*>)*<(?:strong|b)\b[^>]*>(?:(?!<\/p>)[\s\S])*?<\/(?:strong|b)>(?:\s|&nbsp;|<\/(?:span|strong|b)>|<br\s*\/?>)*)<\/p>/gi;

const HEADING_MAX_LENGTH = 140;

/** Bỏ qua thẻ tiêu đề rỗng mà trình soạn thảo để lại. */
function countHeadings(html: string, tag: "h2" | "h3"): number {
  const headings = html.match(
    new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`, "gi"),
  );
  return (headings ?? []).filter((heading) => stripHtml(heading)).length;
}

function isInsideListOrTable(html: string, offset: number): boolean {
  const before = html.slice(0, offset);
  return ["ul", "ol", "table", "blockquote"].some((tag) => {
    const opened = before.match(new RegExp(`<${tag}\\b`, "gi"))?.length ?? 0;
    const closed = before.match(new RegExp(`</${tag}>`, "gi"))?.length ?? 0;
    return opened > closed;
  });
}

/** Nhiều bài cũ dùng cả đoạn in đậm thay cho tiêu đề; đổi chúng thành <h2>. */
function promoteBoldParagraphs(html: string): string {
  return html.replace(
    BOLD_PARAGRAPH,
    (match, inner: string, offset: number) => {
      // Đoạn chỉ có một phần in đậm thì vẫn là đoạn văn.
      const outsideBold = stripHtml(
        inner.replace(/<(strong|b)\b[^>]*>[\s\S]*?<\/\1>/gi, ""),
      );
      const label = stripHtml(inner);
      if (
        outsideBold ||
        !label ||
        label.length > HEADING_MAX_LENGTH ||
        isInsideListOrTable(html, offset)
      ) {
        return match;
      }
      return `<h2>${inner.replace(/<\/?(?:strong|b|span|br)\b[^>]*>/gi, "").trim()}</h2>`;
    },
  );
}

/** Gắn id cho từng tiêu đề và trả về mục lục tương ứng. */
export function prepareArticleContent(contentHtml: string): {
  html: string;
  toc: TocItem[];
} {
  const source =
    countHeadings(contentHtml, "h2") > 1
      ? contentHtml
      : promoteBoldParagraphs(contentHtml);
  const usesH3 =
    countHeadings(source, "h2") < 2 && countHeadings(source, "h3") > 1;
  const headings = usesH3
    ? /<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi
    : /<(h2)\b([^>]*)>([\s\S]*?)<\/\1>/gi;
  const toc: TocItem[] = [];

  const html = source.replace(
    headings,
    (match, tag: string, attributes: string, inner: string) => {
      const label = stripHtml(inner);
      if (!label) return match;

      const id = `section-${toc.length + 1}`;
      toc.push({ id, label });
      const otherAttributes = attributes.replace(/\sid="[^"]*"/i, "");
      return `<${tag} id="${id}"${otherAttributes}>${inner}</${tag}>`;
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
