"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons/IconSprite";

type Props = { onMenuClick?: () => void };

export function Topbar({ onMenuClick }: Props) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button
          className="icon-btn menu-btn"
          aria-label="Buka menu"
          onClick={onMenuClick}
          type="button"
        >
          <Icon name="menu" size={20} />
        </button>

        <Link href="/" className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-name">
            Smart<em>Blog</em>
          </div>
        </Link>

        <nav className="nav">
          <Link href="/" className={isActive("/") ? "active" : ""}>Beranda</Link>
          <Link href="/posts/auto-linking-semantik" className={pathname.startsWith("/posts") ? "active" : ""}>
            Artikel
          </Link>
          <Link href="/glossary" className={isActive("/glossary") ? "active" : ""}>Glosarium</Link>
          <Link href="/topics">Topik</Link>
          <Link href="/about">Tentang</Link>
        </nav>

        <div className="topbar-search">
          <Icon name="search" size={14} />
          <input type="text" placeholder="Cari artikel, istilah, atau penulis…" />
          <kbd>⌘K</kbd>
        </div>

        <div className="topbar-actions">
          <button className="icon-btn" aria-label="Notifikasi" type="button">
            <Icon name="bell" size={18} />
            <span className="dot" />
          </button>
          <button className="icon-btn" aria-label="Bookmarks" type="button">
            <Icon name="bookmark" size={18} />
          </button>
          <Link href="/login" className="btn btn-ghost">Masuk</Link>
          <Link href="/login" className="btn btn-primary">Tulis Artikel</Link>
        </div>
      </div>
    </header>
  );
}
