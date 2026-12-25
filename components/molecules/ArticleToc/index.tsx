import type { TocItem } from "@/lib/blog/content";

export function ArticleToc({ items }: { items: TocItem[] }) {
  return (
    <nav
      aria-labelledby="article-toc"
      className="text-sm leading-normal lg:min-h-36 lg:overflow-y-auto lg:overscroll-contain">
      <h2
        id="article-toc"
        className="pb-2 font-semibold text-heading">
        Table of contents
      </h2>
      <ul className="border-l border-border">
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="-ml-px block border-l border-transparent py-1.5 pl-4 transition first-letter:uppercase hover:border-primary hover:text-heading">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
