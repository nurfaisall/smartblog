# Glosarium — Detail Teknis

## Cara Kerja

1. Saat post dipublish, NLP engine mengekstrak kandidat istilah (noun phrases teknis/unik)
2. Kandidat yang frekuensinya > 2 di seluruh blog masuk tabel `GlossaryTerm` dengan `definition = null`
3. Penulis mengisi definisi via `/dashboard/glossary`
4. Di halaman artikel, istilah yang sudah ada definisinya dibungkus `<GlossaryTooltip>` component

---

## Komponen UI

### `<GlossaryTooltip>`

```tsx
// src/components/reader/GlossaryTooltip.tsx
// Props: term (string), definition (string)
// Behavior: hover → show tooltip dalam 200ms
// Mobile: tap → toggle tooltip
// Accessibility: role="tooltip", aria-describedby
```

### Styling istilah glosarium

```css
/* Di artikel, istilah glosarium tampil dengan: */
border-bottom: 2px dashed theme('colors.blue.400');
cursor: help;
```

---

## Caching Strategy

- Tooltip data di-cache di Redis dengan key: `glossary:term:{termId}`
- TTL: 5 menit
- Invalidate saat penulis update definisi
- Jika Redis miss → ambil dari DB, set cache

```typescript
// src/features/glossary/getTermDefinition.ts
export async function getTermDefinition(termId: string) {
  const cached = await redis.get(`glossary:term:${termId}`)
  if (cached) return JSON.parse(cached)
  
  const term = await prisma.glossaryTerm.findUnique({ where: { id: termId } })
  if (term) await redis.setex(`glossary:term:${termId}`, 300, JSON.stringify(term))
  return term
}
```

---

## Halaman Publik `/glossary`

- Server-rendered (SSR) untuk SEO
- Alphabet jump links: A | B | C ... Z
- Filter per kategori (kategori diisi penulis saat tambah istilah)
- Search client-side dengan Typesense instant search

---

## Dashboard `/dashboard/glossary`

- Tabel istilah: term | definisi | kategori | jumlah artikel | aksi
- Aksi: Edit (inline), Hapus (konfirmasi), Lihat artikel yang pakai istilah ini
- Tambah istilah manual: form sederhana (term + definisi + kategori opsional)
