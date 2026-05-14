# Komponen UI — Referensi dari Design Prototype

> Selalu buka `docs/design/index.html` dan `docs/design/styles.css` untuk referensi visual lengkap.
> Dokumen ini merangkum komponen yang **wajib** diimplementasikan pixel-perfect.

---

## Screen yang Ada di Design

| ID | Screen | Route |
|----|--------|-------|
| 01 | Home | `/` |
| 02 | Article Detail | `/posts/[slug]` |
| 03 | Login | `/login` |
| 04 | Glossary | `/glossary` |

---

## Layout Global

### Topbar
- Fixed, blur backdrop (`backdrop-filter: blur(12px)`)
- Kiri: hamburger (mobile) + brand mark "S" bulat + "Smart*Blog*" (Blog = italic serif)
- Tengah: nav links (Beranda, Artikel, Glosarium, Topik, Tentang)
- Kanan: search bar dengan `⌘K` hint + icon notifikasi + bookmark + tombol Masuk + Tulis Artikel
- Mobile: nav disembunyikan, hanya hamburger + brand + 2 tombol

### Sidebar (Desktop: 240px fixed, Mobile: drawer)
- Section "Jelajah" — link dengan dot warna per kategori
- Section "Kategori" — dengan count badge kanan
- Section "Tag Populer" — cloud tag kecil
- Section "Sedang Dibahas" — link diskusi dengan timestamp mono
- Mobile: overlay scrim saat sidebar terbuka

---

## Komponen Halaman Home

### Hero
- Layout 2 kolom: teks kiri, stats grid kanan
- Eyebrow: pulsating dot + teks edisi
- H1: serif, dengan `<em>` untuk kata yang di-italic
- `.auto-link-demo` — span dengan underline teal animasi
- Stats: 4 cards dengan angka besar + label + trend arrow

### Card Artikel (Featured Grid)
- Large card: lebar penuh dengan hero image area + placeholder SVG pattern
- Regular card: portrait, image + kategori + judul + deskripsi + author avatar + tanggal
- Semua card clickable, `cursor: pointer`
- Image placeholder: SVG geometric patterns berbasis warna design token

### Post List (Posting Terbaru)
- Row dengan: nomor index (mono) + judul + meta + badge "X auto-link" + tanggal
- Hover: background paper-2

### Glossary Preview (di Home)
- Grid 3 kolom cards: kategori pill + term besar + definisi pendek
- Clickable menuju `/glossary`

---

## Komponen Halaman Article

### Article Header
- Breadcrumb dengan separator `/`
- Judul H1 serif besar
- Subtitle/lead paragraph
- Meta row: author avatar + nama + tanggal + baca menit + pill "N auto-link" + pill "N istilah"

### Article Hero Image
- Full-width, aspect ratio ~2:1
- Placeholder SVG dengan geometric pattern + caption italic

### Prose Content
- `.glossary-term` — span dengan tooltip nested di dalamnya
- `.tooltip` — card tooltip dengan term, definisi, kategori pill; muncul saat hover parent
- `.autolink` — `<a>` dengan `color: teal`, `text-decoration: underline dashed`
- Heading H2, H3 bisa di-anchor
- `<blockquote>` — border kiri teal 3px, italic, padding kiri 24px
- `<code>` — mono font, background paper-3, rounded

### Article Rail (Sidebar kanan artikel)
- TOC sticky dengan scroll-spy (link `.current` = teal)
- Artikel Terkait: list link dengan sub-teks author + menit

### Article Footer
- Tag cloud
- Share buttons: Twitter, LinkedIn, copy link, bookmark, share

---

## Komponen Login Page

### Left Panel (art/marketing)
- Badge "Bergabung dengan X penulis" dengan pulsating dot
- H2 serif dengan `<em>`
- Feature list: nomor 2-digit + bold title + deskripsi
- Testimonial quote dengan attribution

### Right Panel (form)
- Eyebrow kecil mono
- H2 selamat datang
- Form fields: email + password (dengan toggle show/hide)
- Checkbox "Ingat saya" + link "Lupa sandi?"
- CTA button primary + divider "atau lanjutkan dengan"
- SSO buttons: Google + GitHub dengan icon SVG inline
- Legal text dengan link

---

## Komponen Glossary Page

### Header Glosarium
- Eyebrow: jumlah istilah + tanggal update
- H1 serif dengan `<em>`
- Deskripsi singkat
- Alphabet jump links (A–Z), yang tidak ada entri = disabled/muted

### Glossary Grid (per huruf)
- Letter header besar dengan count
- Grid 3 kolom cards: kategori pill + term besar + definisi 2-3 baris
- Card hover: elevasi ringan

---

## Token & Utility CSS

```css
/* Font families */
--font-serif: 'Newsreader', Georgia, serif
--font-sans:  'Work Sans', system-ui, sans-serif
--font-mono:  'JetBrains Mono', 'Fira Code', monospace

/* Spacing scale: 4px base */
/* Border radius: 6px default, 12px card, 999px pill */
/* Transition: 150ms ease untuk hover, 200ms untuk tooltip */

/* Breakpoints */
/* Mobile: < 768px */
/* Tablet: 768px–1024px */
/* Desktop: > 1024px */
```

---

## Komponen yang Butuh Implementasi Khusus

### `<GlossaryTooltip>` (paling kompleks)
- Trigger: hover (desktop) / tap (mobile)
- Delay munculnya: 200ms (pakai `setTimeout` + `clearTimeout`)
- Posisi: di atas kata, tapi flip ke bawah kalau terlalu dekat top viewport
- Konten: term bold + definisi + kategori pill kecil
- Dismiss: mouse leave + 300ms grace period (agar bisa hover ke tooltip sendiri)
- Accessibility: `role="tooltip"`, `aria-describedby`

### `<AutoLinkHighlight>` (di editor)
- Saat kata/frasa di editor cocok dengan saran, tambahkan highlight biru muda
- Bukan link sungguhan — hanya visual indicator sebelum approve
- Klik → buka Link Preview Panel

### Link Preview Panel (di editor)
- Slide-in dari kanan
- List saran: phrase + judul artikel target + score percentage + tombol ✓ Approve / ✗ Reject
- Bulk approve all
- Realtime: muncul otomatis setelah save/publish
