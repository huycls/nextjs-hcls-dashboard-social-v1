import Link from "next/link";
import { buildBlogHref, type BlogQuery } from "@/lib/blog/routes";
import { cn } from "@/lib/utils/tailwind-merge";

const itemClassName =
  "grid h-11 min-w-11 place-items-center rounded-[10px] px-3 text-[15px] font-medium transition hover:text-heading";

/** Trang đầu, trang cuối và các trang sát trang hiện tại; `null` là dấu "…". */
function getVisiblePages(page: number, totalPages: number): (number | null)[] {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (n) =>
      n === 1 ||
      n === totalPages ||
      Math.abs(n - page) <= 1 ||
      (page === 1 && n === 3),
  );

  return pages.flatMap((n, i) =>
    i > 0 && n - pages[i - 1] > 1 ? [null, n] : [n],
  );
}

type BlogPaginationProps = {
  query: BlogQuery;
  page: number;
  totalPages: number;
};

export function BlogPagination({
  query,
  page,
  totalPages,
}: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  const hrefFor = (n: number) => buildBlogHref({ ...query, page: n });

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-1 pt-4">
      {page > 1 && (
        <Link
          href={hrefFor(page - 1)}
          className={itemClassName}>
          Previous
        </Link>
      )}
      {getVisiblePages(page, totalPages).map((n, i) =>
        n === null ? (
          <span
            key={`gap-${i}`}
            className="px-1.5 text-muted">
            …
          </span>
        ) : (
          <Link
            key={n}
            href={hrefFor(n)}
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            className={cn(
              itemClassName,
              n === page && "bg-heading text-background hover:text-background",
            )}>
            {n}
          </Link>
        ),
      )}
      {page < totalPages && (
        <Link
          href={hrefFor(page + 1)}
          className={itemClassName}>
          Next
        </Link>
      )}
    </nav>
  );
}
