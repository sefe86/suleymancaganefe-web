"use client";

import { useState } from "react";

export default function PublicationList({
  title,
  description,
  items,
  defaultOpenCount = 5,
}: {
  title: string;
  description: string;
  items: string[];
  defaultOpenCount?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, defaultOpenCount);

  return (
    <div className="border-b border-line py-12 first:pt-0 last:border-none">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl text-ink">{title}</h3>
        <span className="font-mono text-xs uppercase tracking-widest text-crimson">
          {items.length} kayıt
        </span>
      </div>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft">{description}</p>

      <ol className="mt-8 space-y-5">
        {visible.map((item, i) => (
          <li key={i} className="flex gap-4 text-sm leading-relaxed text-ink-soft">
            <span className="mt-0.5 shrink-0 font-mono text-xs text-crimson">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>

      {items.length > defaultOpenCount && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-6 font-mono text-xs uppercase tracking-widest text-crimson hover:underline"
        >
          {expanded ? "Daha Az Göster ↑" : `Tümünü Göster (${items.length}) →`}
        </button>
      )}
    </div>
  );
}
