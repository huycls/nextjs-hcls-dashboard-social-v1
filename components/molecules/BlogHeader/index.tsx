import { Suspense } from "react";
import Link from "next/link";
import { AnimatedThemeToggler } from "@/components/atoms/AnimatedThemeToggler";
import { BlogLogo } from "@/components/atoms/BlogLogo";
import { BlogNavLinks, BlogNavList } from "@/components/molecules/BlogNavLinks";
import { BLOG_NAME } from "@/lib/blog/config";

export function BlogHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex min-h-[68px] max-w-[1200px] flex-wrap items-center gap-x-9 px-5 py-2.5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2">
          <BlogLogo className="h-[34px] w-[39px]" />
          <span className="text-xl font-bold tracking-tight text-heading">
            {BLOG_NAME}
          </span>
        </Link>

        <div className="order-3 w-full sm:order-none sm:w-auto">
          <Suspense fallback={<BlogNavList />}>
            <BlogNavLinks />
          </Suspense>
        </div>

        <AnimatedThemeToggler className="ml-auto grid h-11 w-11 cursor-pointer place-items-center rounded-full transition hover:bg-surface-elevated hover:text-heading [&_svg]:h-[19px] [&_svg]:w-[19px]" />
      </div>
    </header>
  );
}
