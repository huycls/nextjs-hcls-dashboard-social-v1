"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { buildBlogHref } from "@/lib/blog/routes";
import { BLOG_INDEX_PATH } from "@/lib/site-config";
import { cn } from "@/lib/utils/tailwind-merge";
import { WP_CATEGORY_NAV } from "@/lib/wp/categoryNav";

const links = [
  { label: "Latest", category: undefined },
  ...WP_CATEGORY_NAV.map(({ slug, label }) => ({ label, category: slug })),
];

/** `active`: slug danh mục đang xem, `null` là "Latest", `undefined` là không tô mục nào. */
export function BlogNavList({ active }: { active?: string | null }) {
  return (
    <nav
      aria-label="Main"
      className="flex items-center gap-5 text-[15px] sm:gap-[26px]">
      {links.map(({ label, category }) => {
        const isActive = active !== undefined && active === (category ?? null);
        return (
          <Link
            key={label}
            href={buildBlogHref({ category })}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "py-2.5 transition hover:text-heading",
              isActive && "font-semibold text-heading",
            )}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function BlogNavLinks() {
  const pathname = usePathname();
  const category = useSearchParams().get("category");

  return (
    <BlogNavList active={pathname === BLOG_INDEX_PATH ? category : undefined} />
  );
}
