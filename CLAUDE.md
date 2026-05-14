# SmartBlog — CLAUDE.md

Blog pribadi cerdas dengan **Auto-Linking semantik** dan **Glosarium dinamis** otomatis.
Pembaca bisa hover istilah untuk melihat definisi, dan kata-kata yang relevan dengan postingan lain otomatis jadi hyperlink.

---

## Stack Teknologi

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes + Prisma ORM
- **Database:** PostgreSQL
- **NLP/Search:** Typesense (full-text + vector search)
- **Cache:** Redis (tooltip cache, link suggestions)
- **Auth:** NextAuth.js
- **Testing:** Vitest + Playwright (E2E)
- **Package manager:** pnpm

---

## Design System (dari Claude Design)

Design sudah diprototype di `docs/design/index.html` + `docs/design/styles.css`.
**Baca file-file ini sebelum membuat komponen UI apapun.**

### Tipografi
- **Serif:** `Newsreader` (heading artikel, hero, brand name italic)
- **Sans:** `Work Sans` (body, UI, nav, label)
- **Mono:** `JetBrains Mono` (kode, meta, timestamp, tag)

### Warna Utama (CSS custom properties)
```css
--ink:          oklch(0.17 0.015 80)    /* teks utama */
--ink-2:        oklch(0.35 0.015 80)    /* teks sekunder */
--ink-3:        oklch(0.55 0.015 80)    /* teks tersier/placeholder */
--paper:        oklch(0.98 0.006 85)    /* background utama */
--paper-2:      oklch(0.95 0.008 80)    /* background card */
--paper-3:      oklch(0.91 0.010 80)    /* background subtle */
--teal:         oklch(0.55 0.10 195)    /* aksen utama (link, CTA) */
--amber:        oklch(0.78 0.13 80)     /* aksen sekunder */
--terracotta:   oklch(0.62 0.13 42)     /* aksen tersier */
--rule:         oklch(0.88 0.008 80)    /* border/divider */
```

### Komponen Kunci (implementasikan persis seperti di design)
- **Topbar:** fixed, blur backdrop, brand mark "S" + "SmartBlog" serif italic
- **Sidebar:** collapsible di mobile, fixed di desktop, dengan dot warna per kategori
- **Card artikel:** dua ukuran (large featured + regular), striped placeholder image SVG
- **Glossary Tooltip:** hover → muncul dalam 200ms, tampilkan term + definisi + kategori
- **Auto-link highlight:** `<a class="autolink">` dengan underline teal dashed
- **Pill/tag:** rounded, background paper-2, border rule
- **TOC sidebar artikel:** sticky, scroll-spy aktif

---

## Struktur Direktori

```
smartblog/
├── src/
│   ├── app/                  # Next.js App Router (pages & layouts)
│   ├── components/
│   │   ├── editor/           # WYSIWYG editor & link preview panel
│   │   ├── reader/           # Halaman baca (GlossaryTooltip, autolink)
│   │   └── dashboard/        # Dashboard penulis
│   ├── features/
│   │   ├── auto-link/        # NLP engine & link suggestion
│   │   ├── glossary/         # Manajemen & tampilan glosarium
│   │   └── posts/            # CRUD postingan
│   ├── lib/                  # Shared utils, Prisma client, Redis client
│   └── types/                # TypeScript type definitions
├── prisma/                   # Schema & migrations
├── docs/
│   ├── design/               # ← Prototype HTML dari Claude Design (referensi UI)
│   │   ├── index.html        # Semua screens: Home, Article, Glossary, Login
│   │   └── styles.css        # Design tokens & component styles
│   └── agent_docs/           # Dokumentasi teknis detail
├── .claude/agents/           # Subagent definitions
├── CLAUDE.md                 # ← file ini
└── SPEC.md                   # Spesifikasi produk lengkap
```

---

## Cara Menjalankan Project

```bash
# Install dependencies
pnpm install

# Setup environment (copy .env.example → .env.local, isi nilai)
cp .env.example .env.local

# Database setup
pnpm db:push        # push schema ke DB
pnpm db:seed        # seed data awal

# Jalankan services (Docker)
docker-compose up -d   # PostgreSQL + Redis + Typesense

# Development server
pnpm dev            # http://localhost:3000

# Testing
pnpm test           # unit tests (vitest)
pnpm test:e2e       # E2E tests (playwright)

# Type check & lint
pnpm typecheck
pnpm lint
```

---

## Aturan Wajib

- **JANGAN** commit tanpa lulus `pnpm typecheck && pnpm lint`
- **JANGAN** hardcode API keys atau secrets — selalu pakai `.env.local`
- **SELALU** buat migration Prisma saat mengubah schema: `pnpm db:migrate`
- **SELALU** tulis unit test untuk logic di `features/`
- **SELALU** baca `docs/design/index.html` sebelum membuat/mengubah komponen UI
- Gunakan **Bahasa Indonesia** untuk komentar dan commit message

---

## Panduan Dokumentasi Detail

Baca file berikut **hanya saat relevan** (jangan baca semua sekaligus):

| Topik | File |
|-------|------|
| Auto-linking & NLP engine | `docs/agent_docs/auto_linking.md` |
| Glosarium — logic & DB schema | `docs/agent_docs/glossary.md` |
| Konvensi kode & style guide | `docs/agent_docs/code_conventions.md` |
| Komponen UI & spesifikasi design | `docs/agent_docs/ui_components.md` |
| Design prototype (referensi visual) | `docs/design/index.html` + `docs/design/styles.css` |

---

## Cara Kerja Agent

| Agent | Kapan Dipakai |
|-------|--------------|
| **planner** | Sebelum implementasi fitur baru — buat rencana dulu |
| **ui-builder** | Saat membuat/mengubah komponen UI atau halaman |
| **reviewer** | Setelah selesai implementasi — code review |

Baca SPEC.md untuk context produk yang dalam.
