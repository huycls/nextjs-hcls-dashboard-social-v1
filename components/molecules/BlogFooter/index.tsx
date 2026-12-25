import Link from "next/link";
import {
  BLOG_NAME,
  FOOTER_COMPANY_LINKS,
  FOOTER_SOCIAL_LINKS,
} from "@/lib/blog/config";
import { buildBlogHref } from "@/lib/blog/routes";
import { BLOG_TOPICS } from "@/lib/blog/topics";

const columns = [
  {
    title: "Topics",
    links: BLOG_TOPICS.map(({ slug, label }) => ({
      label,
      href: buildBlogHref({ topic: slug }),
    })),
  },
  { title: "Company", links: FOOTER_COMPANY_LINKS },
  { title: "Follow", links: FOOTER_SOCIAL_LINKS },
];

export function BlogFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 pb-8 pt-14 sm:px-8">
        <div className="flex flex-wrap gap-x-[72px] gap-y-10">
          <div className="flex-[1_1_300px]">
            <p className="text-xl font-bold tracking-tight text-heading">
              {BLOG_NAME}
            </p>
            <p className="mt-3 max-w-[34ch] text-[15px]">
              News and practical guides on AI, automation and technology.
            </p>
          </div>

          {columns.map(({ title, links }) => (
            <nav
              key={title}
              aria-label={title}
              className="min-w-[130px] text-[15px]">
              <h2 className="pb-2 text-sm font-semibold text-heading">
                {title}
              </h2>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="block py-1.5 transition hover:text-heading">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-12 border-t border-border pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {BLOG_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
