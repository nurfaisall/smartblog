import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ padding: "80px 24px", textAlign: "center" }}>
      <div className="eyebrow" style={{ marginBottom: 16 }}>404 · Halaman tidak ditemukan</div>
      <h1 style={{ marginBottom: 16 }}>Catatan ini belum (atau tidak lagi) ada.</h1>
      <p style={{ color: "var(--ink-2)", maxWidth: 480, margin: "0 auto 24px" }}>
        Mungkin tautan tertulis salah, atau artikelnya sudah diarsipkan. Kembali ke beranda
        untuk menemukan jalan.
      </p>
      <Link href="/" className="btn btn-primary">Pulang ke Beranda</Link>
    </div>
  );
}
