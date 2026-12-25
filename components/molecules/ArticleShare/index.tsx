"use client";

import { useState } from "react";

const SHARE_TARGETS = [
  {
    label: "LinkedIn",
    buildUrl: (url: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
  },
  {
    label: "Facebook",
    buildUrl: (url: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  },
  {
    label: "X",
    buildUrl: (url: string, title: string) =>
      `https://x.com/intent/post?url=${url}&text=${title}`,
  },
];

const buttonClassName =
  "inline-flex min-h-11 cursor-pointer items-center text-sm font-medium transition hover:text-heading";

function getPageUrl(): string {
  return window.location.origin + window.location.pathname;
}

export function ArticleShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(getPageUrl());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-x-[22px]">
      <button
        type="button"
        onClick={copyLink}
        className={buttonClassName}>
        <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
      </button>
      {SHARE_TARGETS.map(({ label, buildUrl }) => (
        <button
          key={label}
          type="button"
          aria-label={`Share on ${label}`}
          onClick={() =>
            window.open(
              buildUrl(
                encodeURIComponent(getPageUrl()),
                encodeURIComponent(title),
              ),
              "_blank",
              "noopener,noreferrer",
            )
          }
          className={buttonClassName}>
          {label}
        </button>
      ))}
    </div>
  );
}
