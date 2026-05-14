import Link from "next/link";
import { Icon } from "@/components/icons/IconSprite";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand" style={{ color: "var(--paper)" }}>
            <div className="brand-mark">S</div>
            <div className="brand-name" style={{ color: "var(--paper)" }}>
              Smart<em style={{ color: "oklch(0.78 0.13 80)" }}>Blog</em>
            </div>
          </Link>
          <p>Sebuah perpustakaan pribadi yang menautkan dirinya sendiri — perlahan, semantik, dan tanpa ribut.</p>
          <form className="footer-newsletter" action="#" method="post">
            <input type="email" placeholder="alamat email" required />
            <button type="submit">Berlangganan</button>
          </form>
        </div>

        <div className="footer-col">
          <h5>Produk</h5>
          <ul>
            <li><Link href="/">Beranda</Link></li>
            <li><Link href="/posts">Artikel</Link></li>
            <li><Link href="/glossary">Glosarium</Link></li>
            <li><Link href="/authors">Penulis <span className="new">12</span></Link></li>
            <li><Link href="/topics">Topik</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Sumber Daya</h5>
          <ul>
            <li><Link href="/docs">Dokumentasi</Link></li>
            <li><Link href="/api-docs">API Referensi <span className="new">v2</span></Link></li>
            <li><Link href="/changelog">Changelog</Link></li>
            <li><Link href="/rss.xml">RSS Feed</Link></li>
            <li><Link href="/status">Status</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Dukungan</h5>
          <ul>
            <li><Link href="/help">Pusat Bantuan</Link></li>
            <li><Link href="/contact">Kontak</Link></li>
            <li><Link href="/community">Komunitas</Link></li>
            <li><Link href="/bugs">Laporkan Bug</Link></li>
            <li><Link href="/privacy">Status Privasi</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Tentang</h5>
          <ul>
            <li><Link href="/philosophy">Filosofi Desain</Link></li>
            <li><Link href="/team">Tim Inti</Link></li>
            <li><Link href="/careers">Karier <span className="new">3</span></Link></li>
            <li><Link href="/terms">Ketentuan</Link></li>
            <li><Link href="/privacy">Privasi</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 SmartBlog · v0.1.0 · build local · Mei 2026</span>
        <div className="social">
          <Link href="https://twitter.com" aria-label="Twitter"><Icon name="twitter" size={14} /></Link>
          <Link href="https://github.com" aria-label="GitHub"><Icon name="github" size={14} /></Link>
          <Link href="https://linkedin.com" aria-label="LinkedIn"><Icon name="linkedin" size={14} /></Link>
        </div>
        <span>Dibangun di Bandung dengan ☕</span>
      </div>
    </footer>
  );
}
