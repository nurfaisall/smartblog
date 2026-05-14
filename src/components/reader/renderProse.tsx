import { Fragment, type ReactNode } from "react";

type GlossaryEntry = { term: string; slug: string; definition: string; category?: string | null };

/**
 * Server-side rendering konten artikel HTML dengan injeksi tooltip glosarium.
 * Mengganti placeholder `<span data-glossary="slug">...</span>` menjadi struktur
 * tooltip sesuai design prototype.
 */
export function renderProse(html: string, glossary: GlossaryEntry[]): ReactNode {
  const bySlug = new Map(glossary.map((g) => [g.slug, g]));

  // Pecah berdasarkan placeholder glossary span
  const parts = html.split(/(<span data-glossary="[^"]+">[^<]*<\/span>)/g);

  return parts.map((chunk, i) => {
    const m = chunk.match(/^<span data-glossary="([^"]+)">([^<]*)<\/span>$/);
    if (!m) {
      return <Fragment key={i}><span dangerouslySetInnerHTML={{ __html: chunk }} /></Fragment>;
    }
    const [, slug, label] = m;
    const entry = bySlug.get(slug);
    if (!entry) {
      return <Fragment key={i}>{label}</Fragment>;
    }
    return (
      <span key={i} className="glossary-term">
        {label}
        <span className="tooltip">
          <span className="tip-term">{entry.term}</span>
          {entry.definition}
          {entry.category && <span className="tip-cat">{entry.category}</span>}
        </span>
      </span>
    );
  });
}

/**
 * Ekstrak heading h2/h3 dari HTML untuk Table of Contents.
 */
export function extractTOC(html: string): { id: string; level: 2 | 3; text: string }[] {
  const out: { id: string; level: 2 | 3; text: string }[] = [];
  const re = /<h([23])\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    out.push({
      id: m[2],
      level: Number(m[1]) as 2 | 3,
      text: m[3].replace(/<[^>]+>/g, "").trim(),
    });
  }
  return out;
}
