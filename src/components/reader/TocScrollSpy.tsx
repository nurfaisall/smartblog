"use client";

import { useEffect, useState } from "react";

type Item = { id: string; level: 2 | 3; text: string };

export function TocScrollSpy({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    if (items.length === 0) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        let active = items[0].id;
        for (const it of items) {
          const el = document.getElementById(it.id);
          if (el && el.getBoundingClientRect().top < 140) active = it.id;
        }
        setCurrent(active);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="toc-list">
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={
            (it.level === 3 ? "indent " : "") + (current === it.id ? "current" : "")
          }
        >
          {it.text}
        </a>
      ))}
    </nav>
  );
}
