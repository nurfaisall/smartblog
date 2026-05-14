# SmartBlog — SPEC.md (Spesifikasi Produk)

> Dokumen ini adalah referensi produk utama. Claude Code membaca ini saat butuh konteks produk yang dalam.

---

## Ringkasan Produk

SmartBlog adalah platform blog pribadi yang secara otomatis:
1. Mendeteksi kata/frasa di postingan baru yang cocok dengan postingan lama → sisipkan hyperlink otomatis
2. Membangun glosarium dari istilah-istilah penting → tampilkan tooltip definisi saat hover

**Target pengguna:** Blogger profesional, peneliti, akademisi yang menulis banyak konten terhubung.

---

## Fitur Inti (MVP)

### F-01: Auto-Linking Semantik

**Alur:**
1. Penulis save/publish artikel baru
2. Backend ekstrak entitas & frasa kunci dari artikel baru
3. Bandingkan dengan index semua artikel yang ada (vector similarity, threshold 70%)
4. Return daftar saran: `{ phrase, targetPostSlug, targetPostTitle, score }`
5. Tampilkan di **Link Preview Panel** — penulis approve/reject tiap saran
6. Yang diapprove → sisipkan `<a href="/posts/[slug]">` ke konten HTML

**Acceptance Criteria:**
- Akurasi ≥ 85% (link diapprove penulis, tidak ditolak)
- Proses selesai < 3 detik untuk artikel 2000 kata
- Tidak ada link duplikat pada kata/frasa yang sama dalam satu artikel
- Penulis bisa disable auto-linking per artikel (field `autoLink: false` di DB)

---

### F-02: Glosarium Dinamis

**Alur:**
1. NLP engine ekstrak istilah teknis/unik dari setiap postingan saat publish
2. Istilah muncul > 2x di seluruh blog → masuk kandidat glosarium
3. Penulis tambahkan definisi melalui Dashboard → `/dashboard/glossary`
4. Di halaman artikel: istilah glosarium tampil dengan `border-bottom: dashed` + tooltip hover
5. Halaman publik `/glossary` — list semua istilah, terurut A-Z, bisa filter per kategori

**Acceptance Criteria:**
- Tooltip muncul < 200ms setelah hover
- Perubahan definisi langsung tercermin di semua artikel (pakai Redis TTL 5 menit)
- Satu istilah = satu definisi, konsisten di semua artikel

---

### F-03: Editor Blog (WYSIWYG)

- Berbasis Tiptap editor
- Support: heading, bold, italic, list, blockquote, code block, gambar
- Preview real-time di samping editor
- Highlight otomatis kata-kata yang akan di-auto-link (warna biru muda)
- Draft auto-save setiap 30 detik ke localStorage

---

### F-04: Dashboard Penulis

**Halaman:**
- `/dashboard` — overview statistik (total post, total link, top artikel)
- `/dashboard/posts` — list semua post (draft, published)
- `/dashboard/posts/new` — buat post baru
- `/dashboard/posts/[id]/edit` — edit post + Link Preview Panel
- `/dashboard/glossary` — kelola glosarium (tambah/edit/hapus istilah)

---

## Data Model (Ringkasan)

```prisma
model Post {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  content     String   // HTML content
  autoLink    Boolean  @default(true)
  status      PostStatus @default(DRAFT)
  authorId    String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  author      User     @relation(fields: [authorId], references: [id])
  links       PostLink[]
  terms       PostTerm[]
}

model GlossaryTerm {
  id          String   @id @default(cuid())
  term        String   @unique
  definition  String
  category    String?
  authorId    String
  createdAt   DateTime @default(now())

  author      User     @relation(fields: [authorId], references: [id])
  postTerms   PostTerm[]
}

model PostLink {
  id            String   @id @default(cuid())
  sourcePostId  String
  targetPostId  String
  phrase        String   // kata/frasa yang dijadikan link
  approved      Boolean  @default(false)
  score         Float    // similarity score 0-1
  createdAt     DateTime @default(now())

  sourcePost    Post     @relation("SourceLinks", fields: [sourcePostId], references: [id])
  targetPost    Post     @relation("TargetLinks", fields: [targetPostId], references: [id])
}

model PostTerm {
  postId  String
  termId  String
  post    Post         @relation(fields: [postId], references: [id])
  term    GlossaryTerm @relation(fields: [termId], references: [id])
  @@id([postId, termId])
}
```

---

## API Endpoints Utama

| Method | Path | Deskripsi |
|--------|------|-----------|
| GET | `/api/posts` | List semua post (dengan filter status) |
| POST | `/api/posts` | Buat post baru |
| GET | `/api/posts/[slug]` | Detail post (publik) |
| PUT | `/api/posts/[id]` | Update post |
| DELETE | `/api/posts/[id]` | Hapus post |
| POST | `/api/posts/[id]/analyze` | Trigger auto-link analysis |
| GET | `/api/posts/[id]/links` | List saran link untuk post |
| PATCH | `/api/posts/[id]/links/[linkId]` | Approve/reject satu link |
| GET | `/api/glossary` | List semua istilah glosarium |
| POST | `/api/glossary` | Tambah istilah |
| PUT | `/api/glossary/[id]` | Edit istilah |
| DELETE | `/api/glossary/[id]` | Hapus istilah |

---

## KPI Sukses

- Auto-link accuracy ≥ 85%
- Page load < 2 detik (LCP)
- Tooltip response < 200ms
- Uptime 99.9%
- MAU 10.000 dalam 6 bulan
- Session duration naik 40% vs baseline

---

## Out of Scope (V1)

- Multi-author / kolaborasi
- Komentar pembaca
- Monetisasi / premium subscription
- Mobile app native
- Integrasi platform lain (WordPress, Medium)
- AI generatif untuk nulis konten
