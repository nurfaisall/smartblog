import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Icon } from "@/components/icons/IconSprite";
import { formatDateID, initials } from "@/lib/format";
import { renderProse, extractTOC } from "@/components/reader/renderProse";
import { TocScrollSpy } from "@/components/reader/TocScrollSpy";

type Params = { slug: string };

export async function generateStaticParams() {
  const posts = await prisma.post.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true },
  });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    select: { title: true, excerpt: true },
  });
  return {
    title: post ? `${post.title} — SmartBlog` : "Artikel tidak ditemukan",
    description: post?.excerpt ?? undefined,
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    include: {
      author: true,
      tags: { include: { tag: true } },
      _count: { select: { outgoingLinks: { where: { approved: true } }, terms: true } },
    },
  });

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const glossary = await prisma.glossaryTerm.findMany({
    select: { term: true, slug: true, definition: true, category: true },
  });

  const related = await prisma.post.findMany({
    where: {
      status: "PUBLISHED",
      slug: { not: post.slug },
      ...(post.category ? { category: post.category } : {}),
    },
    select: { slug: true, title: true, readMinutes: true, author: { select: { name: true } } },
    take: 3,
  });

  const toc = extractTOC(post.content);
  const rendered = renderProse(post.content, glossary);

  return (
    <div className="article-shell">
      <article className="article-main">
        <header className="article-header">
          <div className="article-breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">/</span>
            <Link href={`/category/${encodeURIComponent(post.category ?? "umum")}`}>
              {post.category ?? "Umum"}
            </Link>
            <span className="sep">/</span>
            <span className="current">{post.title}</span>
          </div>

          <h1 className="article-title">{post.title}</h1>
          {post.subtitle && <p className="article-subtitle">{post.subtitle}</p>}

          <div className="article-meta-row">
            <div className="author">
              <div className="author-avatar">{initials(post.author.name)}</div>
              <div>
                <div className="author-name">{post.author.name}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: ".05em" }}>
                  Penulis
                </div>
              </div>
            </div>
            <span className="divider" />
            <span>
              {post.publishedAt ? formatDateID(post.publishedAt) : "Draft"} · {post.readMinutes} menit baca
            </span>
            <span className="divider" />
            <span className="pill">
              <Icon name="link" size={11} /> {post._count.outgoingLinks} auto-link
            </span>
            {post._count.terms > 0 && (
              <span className="pill" style={{ background: "var(--terracotta-soft)", color: "oklch(0.45 0.13 42)" }}>
                {post._count.terms} istilah
              </span>
            )}
          </div>
        </header>

        <div className="article-hero-img">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="hero-stripe" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
                <rect width="40" height="40" fill="oklch(0.94 0.03 195)" />
                <line x1="0" y1="0" x2="0" y2="40" stroke="oklch(0.55 0.10 195 / 0.30)" strokeWidth="12" />
              </pattern>
            </defs>
            <rect width="1200" height="600" fill="url(#hero-stripe)" />
            <g transform="translate(600 300)">
              <circle r="180" fill="none" stroke="oklch(0.20 0.015 80 / 0.35)" strokeWidth="1.5" strokeDasharray="3 6" />
              <circle r="110" fill="none" stroke="oklch(0.20 0.015 80 / 0.5)" strokeWidth="1.5" strokeDasharray="3 6" />
              <circle cx="-180" cy="0" r="22" fill="oklch(0.62 0.13 42)" />
              <circle cx="127" cy="-127" r="18" fill="oklch(0.78 0.13 80)" />
              <circle cx="155" cy="92" r="14" fill="oklch(0.20 0.015 80)" />
              <circle cx="-78" cy="-78" r="16" fill="oklch(0.55 0.10 195)" />
              <circle r="44" fill="oklch(0.20 0.015 80)" />
              <text y="6" textAnchor="middle" fontFamily="Newsreader, serif" fontSize="32" fontStyle="italic" fill="oklch(0.78 0.13 80)">∞</text>
            </g>
          </svg>
          <span className="caption">[ ilustrasi · {post.slug}.svg ]</span>
        </div>

        <div className="prose">{rendered}</div>

        <footer className="article-footer">
          {post.tags.length > 0 && (
            <div className="tag-row">
              {post.tags.map(({ tag }) => (
                <span key={tag.id} className="tag">{tag.name}</span>
              ))}
            </div>
          )}
          <div className="article-share">
            <span className="share-text">Berguna? Bagikan ke jaringan Anda.</span>
            <button className="share-btn" aria-label="Bagikan ke Twitter" type="button">
              <Icon name="twitter" size={14} />
            </button>
            <button className="share-btn" aria-label="Bagikan ke LinkedIn" type="button">
              <Icon name="linkedin" size={14} />
            </button>
            <button className="share-btn" aria-label="Salin tautan" type="button">
              <Icon name="link" size={14} />
            </button>
            <button className="share-btn" aria-label="Bookmark" type="button">
              <Icon name="bookmark" size={14} />
            </button>
            <button className="share-btn" aria-label="Bagikan" type="button">
              <Icon name="share" size={14} />
            </button>
          </div>
        </footer>
      </article>

      <aside className="article-rail">
        <div className="toc-head">Daftar Isi</div>
        <TocScrollSpy items={toc} />

        <div className="toc-head">Artikel Terkait</div>
        <div className="related-list">
          {related.length === 0 && <span style={{ fontSize: 13, color: "var(--ink-3)" }}>Belum ada artikel terkait.</span>}
          {related.map((r) => (
            <Link key={r.slug} href={`/posts/${r.slug}`}>
              {r.title}
              <span>{r.author.name} · {r.readMinutes} menit</span>
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
