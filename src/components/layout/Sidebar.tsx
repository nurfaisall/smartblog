"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarProps = {
  open: boolean;
  postsCount: number;
  glossaryCount: number;
  authorsCount: number;
};

const CATEGORIES = [
  { name: "Riset & NLP", count: 34 },
  { name: "Rekayasa", count: 28 },
  { name: "Desain Produk", count: 22 },
  { name: "Catatan Pribadi", count: 19 },
  { name: "Esai Panjang", count: 15 },
  { name: "Tutorial", count: 12 },
];

const TAGS = [
  "embedding", "tooltip", "typesense", "SSR",
  "linguistik", "redis", "tiptap", "bahasa",
];

export function Sidebar({ open, postsCount, glossaryCount, authorsCount }: SidebarProps) {
  const pathname = usePathname();
  const cls = (href: string) =>
    "sidebar-link" + ((href === "/" ? pathname === "/" : pathname.startsWith(href)) ? " active" : "");

  return (
    <aside className={"sidebar" + (open ? " open" : "")}>
      <div className="sidebar-section">
        <h4>Jelajah</h4>
        <div className="sidebar-list">
          <Link href="/" className={cls("/")}>
            <span className="dot-color" style={{ background: "var(--terracotta)" }} />
            Beranda<span className="sidebar-count">∞</span>
          </Link>
          <Link href="/posts" className={cls("/posts")}>
            <span className="dot-color" style={{ background: "var(--teal)" }} />
            Artikel Pilihan<span className="sidebar-count">{postsCount}</span>
          </Link>
          <Link href="/glossary" className={cls("/glossary")}>
            <span className="dot-color" style={{ background: "var(--amber)" }} />
            Glosarium<span className="sidebar-count">{glossaryCount}</span>
          </Link>
          <Link href="/authors" className="sidebar-link">
            <span className="dot-color" style={{ background: "var(--ink-2)" }} />
            Penulis<span className="sidebar-count">{authorsCount}</span>
          </Link>
          <Link href="/timeline" className="sidebar-link">
            <span className="dot-color" style={{ background: "var(--paper-3)" }} />
            Garis Waktu<span className="sidebar-count">2026</span>
          </Link>
        </div>
      </div>

      <div className="sidebar-section">
        <h4>Kategori</h4>
        <div className="sidebar-list">
          {CATEGORIES.map((c) => (
            <Link key={c.name} href={`/category/${encodeURIComponent(c.name)}`} className="sidebar-link">
              {c.name}<span className="sidebar-count">{c.count}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h4>Tag Populer</h4>
        <div className="sidebar-tag-cloud">
          {TAGS.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </aside>
  );
}
