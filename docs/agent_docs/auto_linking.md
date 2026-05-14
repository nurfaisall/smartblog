# Auto-Linking Engine — Detail Teknis

## Overview

Auto-linking bekerja dalam dua tahap:
1. **Indexing** — saat post dipublish, ekstrak frasa & simpan vector embedding
2. **Matching** — saat post baru dianalisis, bandingkan dengan semua embedding yang ada

---

## Library yang Digunakan

- **Typesense** — vector search + full-text index
- **@xenova/transformers** — generate embedding di server (model: `Xenova/paraphrase-multilingual-MiniLM-L12-v2`, support Bahasa Indonesia)
- **compromise** — NLP ringan untuk ekstrak noun phrases (bahasa Inggris)
- **natural** — tokenizer & stemmer Bahasa Indonesia

---

## Alur Kode

### 1. Indexing saat publish

```typescript
// src/features/auto-link/indexPost.ts
export async function indexPost(postId: string, content: string) {
  const phrases = extractPhrases(content)      // ekstrak noun phrases
  const embeddings = await generateEmbeddings(phrases)  // vector per frasa
  await upsertToTypesense(postId, phrases, embeddings)  // simpan ke index
}
```

### 2. Matching saat analisis

```typescript
// src/features/auto-link/analyzePost.ts
export async function analyzePost(postId: string, content: string) {
  const phrases = extractPhrases(content)
  const results: LinkSuggestion[] = []

  for (const phrase of phrases) {
    const embedding = await generateEmbedding(phrase)
    const matches = await searchTypesense(embedding, { exclude: postId, threshold: 0.7 })
    if (matches.length > 0) {
      results.push({ phrase, targetPostId: matches[0].id, score: matches[0].score })
    }
  }

  // Deduplicate: satu frasa hanya satu link
  return deduplicateSuggestions(results)
}
```

---

## Threshold & Tuning

| Parameter | Nilai Default | Keterangan |
|-----------|---------------|------------|
| Similarity threshold | 0.70 | Di bawah ini tidak ditampilkan sebagai saran |
| Max suggestions per post | 15 | Hindari overwhelming penulis |
| Min phrase length | 2 kata | Skip single-word yang terlalu umum |
| Stopwords | Lihat `src/features/auto-link/stopwords.ts` | Kata umum diabaikan |

---

## Error Handling

- Jika Typesense timeout → fallback ke full-text search biasa
- Jika embedding service down → skip auto-link, log error, notify via dashboard
- Jika post target dihapus → link otomatis dihapus via cascade di DB

---

## Testing

```bash
# Unit test untuk phrase extraction
pnpm test src/features/auto-link/

# Integration test dengan Typesense (butuh Typesense running)
pnpm test:integration auto-link
```

Gunakan fixture di `src/features/auto-link/__fixtures__/` untuk test tanpa DB.
