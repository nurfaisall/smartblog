# SmartBlog

Webapp blog-wiki dengan **auto-linking semantik** dan **glosarium dinamis**, dibangun mengikuti `SPEC.md`.

## Stack

- **Next.js 14** (App Router) + **TypeScript** + **React 18**
- **Tailwind CSS 3** (design tokens via CSS variables)
- **Prisma 5** + **PostgreSQL 16**
- **Zod** untuk validasi API

> Komponen NLP (Typesense, Redis, embedding engine) dari SPEC belum di-scaffold pada milestone ini — fokus pertama adalah UI lengkap + REST API + skema database. Auto-link & glossary tooltip sudah berfungsi sebagai *display* (tooltip muncul untuk frasa yang ditandai `<span data-glossary="slug">` di konten); pipeline NLP otomatis menyusul.

## Struktur

```
smartblog/
├── prisma/
│   ├── schema.prisma     # User, Post, GlossaryTerm, PostLink, PostTerm, Tag
│   └── seed.ts           # 5 user + 16 istilah + 9 artikel demo
├── src/
│   ├── app/
│   │   ├── layout.tsx    # AppShell (Topbar + Sidebar + Footer)
│   │   ├── page.tsx      # Home — hero, featured, post list, glossary preview
│   │   ├── posts/[slug]/ # Halaman artikel + TOC scroll-spy + tooltip
│   │   ├── glossary/     # Kamus A-Z dengan alpha jumper
│   │   ├── login/        # Split-layout login art + form
│   │   ├── api/
│   │   │   ├── posts/        # GET list, POST create, GET/PUT/DELETE per slug
│   │   │   ├── glossary/     # GET list, POST create, GET/PUT/DELETE per slug
│   │   │   └── health/       # Cek koneksi DB
│   │   ├── not-found.tsx
│   │   └── globals.css   # Design tokens + komponen styles
│   ├── components/
│   │   ├── layout/       # AppShell, Topbar, Sidebar, Footer
│   │   ├── icons/        # IconSprite + <Icon name="..." />
│   │   ├── home/         # PlaceholderArt (SVG)
│   │   └── reader/       # renderProse, TocScrollSpy
│   └── lib/              # prisma client, api helpers, format utils
├── docker-compose.yml    # PostgreSQL
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

## Quick Start

```powershell
# 1. Install dependencies
pnpm install

# 2. Salin env & isi DATABASE_URL kalau perlu
copy .env.example .env.local

# 3. Jalankan PostgreSQL via Docker
docker compose up -d

# 4. Push schema + seed data
pnpm db:push
pnpm db:seed

# 5. Dev server
pnpm dev
# → http://localhost:3000
```

> Jika tidak pakai pnpm, ganti dengan `npm` atau `yarn` — `package.json` tidak mengunci package manager.

## Scripts

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Next.js dev server (port 3000) |
| `pnpm build` | Production build (jalankan `prisma generate` dulu) |
| `pnpm start` | Jalankan build production |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript strict check |
| `pnpm db:push` | Push schema ke DB tanpa migration history |
| `pnpm db:migrate` | Buat migration baru (development) |
| `pnpm db:seed` | Isi data demo (5 user, 16 istilah, 9 artikel) |
| `pnpm db:studio` | Buka Prisma Studio (browser GUI) |

## Halaman & Endpoint

| Path | Tipe | Deskripsi |
|---|---|---|
| `/` | page | Beranda — hero + featured + post list + glossary preview |
| `/posts/[slug]` | page | Artikel dengan TOC scroll-spy + glossary tooltip + autolink |
| `/glossary` | page | Kamus A-Z |
| `/login` | page | Split-layout dengan form (UI only) |
| `/api/health` | API | Cek koneksi DB |
| `/api/posts` | API | GET list, POST create (Zod validated) |
| `/api/posts/[slug]` | API | GET / PUT / DELETE per artikel |
| `/api/glossary` | API | GET list, POST create |
| `/api/glossary/[slug]` | API | GET / PUT / DELETE per istilah |

## Auto-Link & Glossary Tooltip

Konten artikel disimpan sebagai HTML dengan dua placeholder:

- `<a href="/posts/X" class="autolink">phrase</a>` — auto-link ke artikel lain
- `<span data-glossary="slug">phrase</span>` — auto-tooltip dari glosarium

Server component `renderProse` (lihat `src/components/reader/renderProse.tsx`) menggantikan placeholder kedua menjadi struktur `<span class="glossary-term">…<span class="tooltip">…` saat render — definisi diambil dari DB dalam satu query.

Pipeline NLP penuh (ekstraksi frasa → embedding → vector search → suggestion panel) belum dibuat pada milestone ini; placeholder di atas sudah cukup untuk menunjukkan UX akhir di reader.

## Aturan Project (dari `CLAUDE.md`)

- Komentar & commit message: **Bahasa Indonesia**
- Server Components default — `'use client'` hanya untuk interaktivitas (Topbar, Sidebar, TOC scroll-spy, LoginForm)
- Validasi input API: **Zod** dengan helper `apiResponse / apiError`
- Design tokens & komponen: pre-built dari `docs/design/index.html` + `docs/design/styles.css`
