# Konvensi Kode — SmartBlog

## TypeScript

- Selalu gunakan `type` untuk object shapes, `interface` hanya untuk yang perlu di-extend
- Hindari `any` — gunakan `unknown` lalu narrow dengan type guard
- Export function dengan named export (bukan default), kecuali page components Next.js

## React / Next.js

- Server Components by default — tambahkan `'use client'` hanya kalau perlu interaktivitas
- Fetching data di Server Component, bukan di useEffect
- Naming: PascalCase untuk komponen, camelCase untuk functions & variables

## API Routes

- Selalu validasi input dengan Zod sebelum proses
- Return format konsisten: `{ data, error, meta }` atau gunakan helper `apiResponse()`
- Auth check di awal setiap route yang butuh autentikasi

```typescript
// Pattern standar API route
export async function POST(req: Request) {
  const session = await getServerSession()
  if (!session) return apiError(401, 'Unauthorized')

  const body = await req.json()
  const parsed = CreatePostSchema.safeParse(body)
  if (!parsed.success) return apiError(400, parsed.error)

  const result = await createPost(parsed.data)
  return apiResponse(result, 201)
}
```

## Error Handling

- Gunakan `Result<T, E>` pattern untuk functions yang bisa gagal
- Jangan biarkan error silently fail — selalu log dengan konteks
- User-facing error message harus dalam Bahasa Indonesia

## Database

- Jangan query N+1 — gunakan `include` atau `select` Prisma dengan bijak
- Selalu gunakan `transaction` untuk operasi multi-tabel
- Index pada kolom yang sering di-query: `slug`, `authorId`, `status`

## Testing

- Unit test: logic murni di `features/` harus ≥ 80% coverage
- Nama test: `describe('namaFungsi', () => { it('should ...', ...) })`
- Mock eksternal (DB, Redis, Typesense) di unit test
- Integration test boleh hit DB test yang sesungguhnya
