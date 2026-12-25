import type { TocItem } from "@/lib/blog/content";

export function ArticleToc({ items }: { items: TocItem[] }) {
  return (
    <nav
      aria-label="On this page"
      className="text-sm leading-normal lg:sticky lg:top-[100px] lg:max-h-[calc(100vh-132px)] lg:self-start lg:overflow-y-auto">
      <h2 className="pb-2 font-semibold text-heading">On this page</h2>
      <ul>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block py-1.5 transition hover:text-heading">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
