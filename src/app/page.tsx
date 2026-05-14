import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PlaceholderArt } from "@/components/home/PlaceholderArt";
import { Icon } from "@/components/icons/IconSprite";
import { formatDateID, initials } from "@/lib/format";

const VARIANTS = ["stripe", "dot", "graph"] as const;

async function loadHomeData() {
  const [posts, glossary, totalPosts, totalLinks, totalTerms] = await Promise.all([
    prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: { author: true, _count: { select: { outgoingLinks: true } } },
      orderBy: { publishedAt: "desc" },
      take: 9,
    }),
    prisma.glossaryTerm.findMany({ take: 3, orderBy: { createdAt: "desc" } }),
    prisma.post.count({ where: { status: "PUBLISHED" } }),
    prisma.postLink.count(),
    prisma.glossaryTerm.count(),
  ]);

  return { posts, glossary, totalPosts, totalLinks, totalTerms };
}

export default async function HomePage() {
  const { posts, glossary, totalPosts, totalLinks, totalTerms } = await loadHomeData();

  const featured = posts.slice(0, 3);
  const list = posts.slice(3, 9);

  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow hero-eyebrow">
            <span className="pulse" />
            Edisi · Mei 2026 · No. 47
          </div>
          <h1>
            Sebuah catatan kecil yang <em>tahu dirinya sendiri</em> — dan{" "}
            <span className="auto-link-demo">menautkan setiap gagasan</span> ke gagasan lain.
          </h1>
          <p>
            SmartBlog adalah perpustakaan pribadi yang terus tumbuh. Setiap kali Anda menulis,
            mesin semantik kami mencari koneksi tersembunyi, membangun jaringan rujukan, dan
            menampilkan tooltip definisi pada istilah-istilah penting.
          </p>
          <div className="hero-cta">
            {featured[0] && (
              <Link href={`/posts/${featured[0].slug}`} className="btn btn-primary">
                Baca Edisi Ini <Icon name="arrow-right" size={14} />
              </Link>
            )}
            <Link href="/glossary" className="btn btn-ghost">
              <Icon name="book" size={14} /> Jelajahi Glosarium
            </Link>
          </div>
        </div>

        <div className="hero-stats">
          <Stat num={totalPosts.toLocaleString("id-ID")} label="Artikel terpublikasi" trend="↗ Baru ditambah pekan ini" />
          <Stat num={totalLinks.toLocaleString("id-ID")} label="Hyperlink otomatis" trend="↗ Disetujui penulis" />
          <Stat num={totalTerms.toLocaleString("id-ID")} label="Istilah glosarium" trend="↗ Punya definisi" />
          <Stat num="94" suffix="%" label="Akurasi auto-link" trend="↗ target 85%" />
        </div>
      </section>

      <div className="section-head">
        <h2>Artikel Pilihan</h2>
        <div className="meta">
          <span>Diperbarui 3 jam lalu</span>
          <Link href="/posts">Lihat semua</Link>
        </div>
      </div>

      <div className="featured-grid">
        {featured.map((p, i) => (
          <Link key={p.id} href={`/posts/${p.slug}`} className={"card-article" + (i === 0 ? " large" : "")}>
            <div className="card-img">
              <PlaceholderArt variant={VARIANTS[i % VARIANTS.length]} seed={p.slug} label={`hero · ${p.slug}.svg`} />
            </div>
            <div className="card-cat">
              {p.category ?? "Catatan"} · {p.readMinutes} menit baca
            </div>
            <h3>{p.title}</h3>
            <p>{p.excerpt}</p>
            <div className="card-meta">
              <div className="author-avatar">{initials(p.author.name)}</div>
              <span>
                <strong style={{ color: "var(--ink)" }}>{p.author.name}</strong> ·{" "}
                {p.publishedAt ? formatDateID(p.publishedAt) : "Draft"}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="section-head">
        <h2>Postingan Terbaru</h2>
        <div className="meta">
          <span>{totalPosts} postingan total</span>
          <Link href="/posts">Lihat arsip</Link>
        </div>
      </div>

      <div className="post-list">
        {list.map((p, i) => (
          <Link key={p.id} href={`/posts/${p.slug}`} className="post-row">
            <div className="idx">{String(i + 1).padStart(2, "0")}</div>
            <div>
              <h4>{p.title}</h4>
              <div className="post-row-meta">
                <span>{p.author.name}</span>
                <span>· {p.category ?? "Umum"}</span>
                <span>· {p.readMinutes} menit baca</span>
              </div>
            </div>
            <span className="links-count">{p._count.outgoingLinks} auto-link</span>
            <span className="post-date">{p.publishedAt ? formatDateID(p.publishedAt) : "—"}</span>
          </Link>
        ))}
      </div>

      <div className="section-head">
        <h2>Dari Glosarium</h2>
        <div className="meta">
          <span>{totalTerms} istilah · {glossary.length} terbaru</span>
          <Link href="/glossary">Buka glosarium</Link>
        </div>
      </div>

      <div className="glossary-preview">
        {glossary.map((g) => (
          <Link key={g.id} href={`/glossary#${g.slug}`} className="glossary-card" style={{ display: "block" }}>
            {g.category && <div className="cat">{g.category}</div>}
            <div className="term">{g.term}</div>
            <div className="def">{g.definition}</div>
          </Link>
        ))}
      </div>
    </>
  );
}

function Stat({
  num,
  suffix,
  label,
  trend,
}: {
  num: string;
  suffix?: string;
  label: string;
  trend: string;
}) {
  return (
    <div className="hero-stat">
      <span className="num">
        {num}
        {suffix && <em>{suffix}</em>}
      </span>
      <div className="label">{label}</div>
      <div className="trend">{trend}</div>
    </div>
  );
}
