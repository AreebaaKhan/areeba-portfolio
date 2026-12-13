"use client";

import { ChevronDown, List } from "lucide-react";

export default function PageIndex({ label, items, groups = [{ items }] }) {
  const sections = groups.filter((group) => group.items.length > 0);
  const count = sections.reduce((total, group) => total + group.items.length, 0);

  const heading = (
    <span className="flex items-center gap-2 text-sm font-semibold text-fg">
      <List size={17} aria-hidden="true" />
      {label}
      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs text-accent">
        {count}
      </span>
    </span>
  );

  const links = (
    <div className="space-y-5">
      {sections.map((group) => (
        <div key={group.title ?? label}>
          {group.title && (
            <h2 className="mb-2 font-display text-xs font-semibold tracking-wide text-accent">
              {group.title}
            </h2>
          )}
          <ul aria-label={group.title} className="space-y-1 border-l border-line">
            {group.items.map(({ slug, title }) => (
              <li key={slug}>
                <a
                  href={`#${slug}`}
                  onClick={(event) => {
                    const menu = event.currentTarget.closest("details");
                    if (menu) menu.open = false;
                  }}
                  className="-ml-px block rounded-r-lg border-l-2 border-transparent px-3 py-2 text-sm leading-snug text-fg transition-colors hover:border-accent hover:bg-accent-soft focus-visible:border-accent focus-visible:bg-accent-soft"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <nav aria-label={`${label} index`} className="sticky top-16 z-20 self-start bg-bg py-2 lg:top-20 lg:py-0">
      <div className="hidden lg:block">
        {heading}
        <div className="mt-4 max-h-[calc(100dvh-9rem)] overflow-y-auto">{links}</div>
      </div>
      <details
        className="group relative lg:hidden"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary").focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 [&::-webkit-details-marker]:hidden">
          {heading}
          <ChevronDown size={18} className="group-open:rotate-180" />
        </summary>
        <div className="absolute inset-x-0 top-full mt-1 max-h-[55dvh] overflow-y-auto rounded-xl border border-line bg-surface p-3 shadow-lg">
          {links}
        </div>
      </details>
    </nav>
  );
}
