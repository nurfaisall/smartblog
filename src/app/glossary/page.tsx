import { prisma } from "@/lib/prisma";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const metadata = {
  title: "Glosarium — SmartBlog",
  description: "Kamus istilah teknis SmartBlog yang dibangun perlahan dari ribuan postingan.",
};

export default async function GlossaryPage() {
  const terms = await prisma.glossaryTerm.findMany({
    orderBy: { term: "asc" },
  });

  const grouped = new Map<string, typeof terms>();
  for (const t of terms) {
    const letter = t.term.charAt(0).toUpperCase();
    const arr = grouped.get(letter) ?? [];
    arr.push(t);
    grouped.set(letter, arr);
  }

  const lastUpdated = terms.reduce<Date | null>((acc, t) => {
    const d = t.updatedAt ?? t.createdAt;
    return !acc || d > acc ? d : acc;
  }, null);
  const monthLabel = lastUpdated
    ? lastUpdated.toLocaleString("id-ID", { month: "long", year: "numeric" })
    : "—";

  return (
    <>
      <div className="glossary-head">
        <div className="eyebrow" style={{ marginBottom: 14 }}>
          Glosarium · {terms.length} istilah · diperbarui {monthLabel}
        </div>
        <h1>
          Sebuah <em>kamus kecil</em> yang dibangun perlahan, satu hover pembaca pada suatu waktu.
        </h1>
        <p>
          Setiap istilah di bawah ini muncul lebih dari dua kali di seluruh blog, ditandai oleh
          mesin, lalu didefinisikan oleh penulis. Hover untuk pratinjau, klik untuk membuka.
        </p>

        <div className="alpha-jumper">
          <a className="active">All</a>
          {ALPHABET.map((l) => {
            const has = grouped.has(l);
            return has ? (
              <a key={l} href={`#${l}`}>{l}</a>
            ) : (
              <a key={l} className="disabled">{l}</a>
            );
          })}
        </div>
      </div>

      {Array.from(grouped.entries()).map(([letter, items]) => (
        <section key={letter} className="glossary-section" id={letter}>
          <div className="glossary-letter">
            {letter}
            <span className="count">
              {items.length} {items.length === 1 ? "istilah" : "istilah"}
            </span>
          </div>
          <div className="glossary-grid">
            {items.map((t) => (
              <div key={t.id} className="glossary-card" id={t.slug}>
                {t.category && <div className="cat">{t.category}</div>}
                <div className="term">{t.term}</div>
                <div className="def">{t.definition}</div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {terms.length === 0 && (
        <div style={{ padding: 32, textAlign: "center", color: "var(--ink-3)" }}>
          Belum ada istilah glosarium. Jalankan <code>pnpm db:seed</code> untuk mengisi data awal.
        </div>
      )}
    </>
  );
}
