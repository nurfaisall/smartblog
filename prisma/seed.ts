import { PrismaClient, PostStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Mulai seeding...");

  await prisma.postTag.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.postTerm.deleteMany();
  await prisma.postLink.deleteMany();
  await prisma.glossaryTerm.deleteMany();
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  const andra = await prisma.user.create({
    data: {
      email: "andra@smartblog.id",
      name: "Andra Rifai",
      bio: "Penulis lepas tentang NLP, sistem terdistribusi, dan budaya kerja.",
    },
  });

  const sari = await prisma.user.create({
    data: { email: "sari@smartblog.id", name: "Sari Hadi", bio: "Peneliti UX & desain produk." },
  });

  const yoga = await prisma.user.create({
    data: { email: "yoga@smartblog.id", name: "Yoga Pradana", bio: "Software engineer." },
  });

  const maya = await prisma.user.create({
    data: { email: "maya@smartblog.id", name: "Maya Wulandari", bio: "Linguist komputasional." },
  });

  const bima = await prisma.user.create({
    data: { email: "bima@smartblog.id", name: "Bima Setiawan", bio: "Backend engineer." },
  });

  const terms = [
    {
      term: "Auto-Linking",
      slug: "auto-linking",
      category: "Riset & NLP",
      definition:
        "Proses otomatis menyisipkan hyperlink antar artikel berdasarkan kemiripan semantik frasa, dengan threshold konfigurabel.",
    },
    {
      term: "App Router",
      slug: "app-router",
      category: "Rekayasa",
      definition:
        "Sistem routing berbasis filesystem di Next.js 14 yang mendukung server components secara native.",
    },
    {
      term: "Approval Rate",
      slug: "approval-rate",
      category: "Riset & NLP",
      definition:
        "Persentase saran auto-link yang disetujui penulis — KPI utama untuk akurasi mesin saran.",
    },
    {
      term: "Cosine Similarity",
      slug: "cosine-similarity",
      category: "Rekayasa",
      definition:
        "Ukuran kedekatan antara dua vektor berdasarkan sudut, bukan jarak — nilai 1 berarti arah sama persis.",
    },
    {
      term: "Compromise.js",
      slug: "compromise-js",
      category: "Rekayasa",
      definition:
        "Pustaka NLP ringan untuk ekstraksi frasa nomina (noun phrases) dari teks bahasa Inggris.",
    },
    {
      term: "Embedding",
      slug: "embedding",
      category: "Riset & NLP",
      definition:
        "Representasi numerik dari frasa dalam ruang vektor berdimensi tinggi — dekat di ruang ini berarti dekat dalam makna.",
    },
    {
      term: "Entity Extraction",
      slug: "entity-extraction",
      category: "Riset & NLP",
      definition:
        "Identifikasi entitas (nama orang, tempat, istilah teknis) dari teks bebas — langkah awal sebelum embedding.",
    },
    {
      term: "NLP Engine",
      slug: "nlp-engine",
      category: "Riset & NLP",
      definition:
        "Mesin pemroses bahasa alami yang menangani tokenisasi, ekstraksi frasa, dan generasi embedding di server.",
    },
    {
      term: "Redis TTL",
      slug: "redis-ttl",
      category: "Rekayasa",
      definition:
        "Time-to-live untuk entry cache di Redis — kami menggunakan 300 detik (5 menit) untuk data tooltip glosarium.",
    },
    {
      term: "REST API",
      slug: "rest-api",
      category: "Rekayasa",
      definition:
        "Gaya arsitektur API berbasis HTTP method (GET/POST/PUT/DELETE) yang dipakai di seluruh endpoint SmartBlog.",
    },
    {
      term: "Slug",
      slug: "slug",
      category: "Rekayasa",
      definition:
        "Identifier URL-friendly dari sebuah post — selalu unik, lowercase, dan dipisahkan tanda hubung.",
    },
    {
      term: "SSR",
      slug: "ssr",
      category: "Rekayasa",
      definition:
        "Server-Side Rendering — halaman dirender penuh di server lalu dikirim sebagai HTML, penting untuk SEO halaman glosarium.",
    },
    {
      term: "Typesense",
      slug: "typesense",
      category: "Rekayasa",
      definition:
        "Mesin pencari open-source yang mendukung full-text & vector search dalam satu indeks; alternatif ringan untuk Elasticsearch.",
    },
    {
      term: "Tooltip",
      slug: "tooltip",
      category: "Desain Produk",
      definition:
        "Lapisan UI kecil yang muncul saat hover; di SmartBlog dipakai untuk menampilkan definisi singkat istilah glosarium.",
    },
    {
      term: "Tiptap",
      slug: "tiptap",
      category: "Rekayasa",
      definition:
        "WYSIWYG editor berbasis ProseMirror yang dipakai SmartBlog sebagai antarmuka penulisan utama.",
    },
    {
      term: "Vector Similarity",
      slug: "vector-similarity",
      category: "Rekayasa",
      definition:
        "Ukuran kedekatan dua embedding — biasanya menggunakan cosine similarity. Threshold di SmartBlog: 0.70.",
    },
  ];

  for (const t of terms) {
    await prisma.glossaryTerm.create({ data: { ...t, authorId: andra.id } });
  }

  const tagNames = [
    "embedding",
    "tooltip",
    "typesense",
    "SSR",
    "linguistik",
    "redis",
    "tiptap",
    "bahasa",
    "cosine-similarity",
    "NLP",
  ];
  for (const name of tagNames) {
    await prisma.tag.create({
      data: { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") },
    });
  }

  const articleContent = `
<p>Pada suatu Selasa siang yang biasa saja, saya menulis sebuah catatan tentang <span data-glossary="embedding">embedding multibahasa</span> — sesuatu yang sudah saya bahas berkali-kali sebelumnya. Tetapi kali ini, beberapa detik setelah tombol <em>Publish</em> ditekan, editor menampilkan panel kecil di sebelah kanan: <strong>"Kami menemukan 7 rujukan ke postingan Anda yang lain. Setujui?"</strong></p>

<p>Saya membaca daftarnya, dan dari tujuh saran, enam terasa benar. Yang ketujuh terlalu jauh — tapi saya tidak repot mematikannya. Saya hanya menekan <em>approve</em> untuk enam, dan dalam tiga klik berikutnya artikel saya sudah punya enam <a href="/posts/glosarium-sebagai-graf" class="autolink">hyperlink otomatis</a> ke postingan lama. Catatan saya, untuk pertama kalinya, terhubung pada dirinya sendiri.</p>

<h2 id="s1">Mengapa kita memerlukan ini sama sekali?</h2>
<p>Sebagian besar blog hidup sebagai pulau-pulau. Setiap postingan berdiri sendiri, dengan dunia kecilnya. Tapi pengetahuan tidak bekerja seperti itu. Sebuah esai tentang <span data-glossary="vector-similarity">vector similarity</span> seharusnya menunjuk ke catatan tentang <a href="/posts/glosarium-sebagai-graf" class="autolink">cosine similarity</a>, yang menunjuk ke catatan tentang ruang vektor, yang menunjuk ke catatan tentang <span data-glossary="embedding">embedding</span>. Tanpa tautan, jaringan ini tetap tersembunyi.</p>

<p>Masalahnya: menautkan secara manual itu pekerjaan yang membosankan dan, lebih buruk, tidak konsisten. Hari Senin saya rajin, hari Jumat saya malas. Postingan yang ditulis dengan tergesa-gesa tidak pernah mendapat hyperlink yang layak diterimanya. Maka kami bertanya: bagaimana jika sistem itu sendiri yang membaca tulisan kami, dan menyarankan tautan?</p>

<blockquote>"A wiki is not about technology. It's about people who want to share." — sebuah pengingat lama, kini ditafsirkan ulang oleh sebuah mesin yang membaca apa yang mereka tulis.</blockquote>

<h2 id="s2">Cara kerjanya, dijelaskan secara perlahan</h2>
<p>Saat sebuah artikel dipublikasikan, tiga hal terjadi hampir bersamaan. Pertama, <span data-glossary="nlp-engine">NLP engine</span> mengekstrak frasa-frasa kunci — biasanya frasa nomina dengan dua kata atau lebih. Frasa "bahasa Indonesia" diambil; frasa "yang" tidak.</p>

<p>Kedua, setiap frasa diubah menjadi vektor berdimensi 384 menggunakan model <code>paraphrase-multilingual-MiniLM</code>. Vektor ini disimpan di <span data-glossary="typesense">Typesense</span> bersama metadata seperti slug artikel dan posisi kemunculan. Ketiga, untuk setiap frasa di artikel baru, kami menjalankan pencarian vektor: cari frasa-frasa serupa di artikel-artikel lama, ambil yang skornya di atas 0.70.</p>

<h3 id="s2-1">Mengapa angka 0.70?</h3>
<p>Tidak ada jawaban yang elegan untuk pertanyaan ini. Kami mencoba 0.85 (terlalu ketat — hampir tidak ada saran yang muncul) dan 0.55 (terlalu longgar — terlalu banyak <em>false positive</em>). Pada 0.70, panel saran biasanya berisi 5 sampai 15 item, dan rata-rata <a href="/posts/anatomi-tooltip" class="autolink">tingkat approval penulis</a> mencapai 87% — di atas target 85% yang kami tetapkan di awal.</p>

<h2 id="s3">Apa yang masih sulit</h2>
<p>Tiga hal yang belum kami pecahkan dengan rapi. Pertama, <strong>frasa polisemi</strong>: kata "kucing" di artikel zoologi tidak boleh menjadi tautan ke postingan kami tentang Adobe Lightroom (yang menyebut kucing pemilik penulis dalam paragraf pembuka). Konteks penting, dan embedding satu-frasa tidak selalu cukup.</p>

<p>Kedua, <strong>duplikasi</strong>. Jika kata "embedding" muncul lima kali dalam satu artikel, hanya satu yang menjadi tautan — yang pertama. Tapi memilih "yang pertama" tidak selalu benar; kadang penekanan terbaik adalah pada kemunculan kedua atau ketiga. Untuk sekarang kami menerima trade-off ini.</p>

<p>Ketiga, <strong>artikel target yang dihapus</strong>. Apa yang terjadi pada tautan yang merujuk ke artikel yang kemudian dihapus penulisnya? Kami pakai cascade <code>ON DELETE</code> di Postgres — link otomatis hilang. Tapi pembaca yang sudah men-<em>bookmark</em> tetap melihat referensi mati di pikirannya sendiri.</p>

<h2 id="s4">Catatan akhir</h2>
<p>Saya menulis artikel ini di Tiptap, dengan panel <em>Link Preview</em> di sebelah kanan. Tepat sebelum saya menekan <em>Publish</em>, panel itu menyala dengan 23 saran. Saya setujui 19, tolak 4. Dan dalam waktu kurang dari tiga detik, paragraf-paragraf di atas memiliki rujukan ke semua catatan lama saya yang relevan. Pengetahuan saya, dengan ringan, saling memanggil dirinya sendiri.</p>
`.trim();

  const posts = [
    {
      title: "Bagaimana sebuah blog bisa menautkan dirinya sendiri tanpa diminta?",
      slug: "auto-linking-semantik",
      subtitle:
        "Sebuah eksplorasi mendalam tentang embedding multibahasa, pencarian vektor, dan kenapa kemiripan kosinus 0.7 menjadi ambang yang masuk akal.",
      excerpt:
        "Sebuah eksplorasi mendalam tentang embedding multibahasa, pencarian vektor, dan kenapa kemiripan kosinus 0.7 menjadi ambang yang masuk akal — sebuah catatan dari ruang kerja kecil.",
      content: articleContent,
      category: "Riset & NLP",
      readMinutes: 12,
      authorId: andra.id,
      publishedAt: new Date("2026-05-12"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: "Anatomi sebuah tooltip yang sopan",
      slug: "anatomi-tooltip",
      subtitle: "Kapan tooltip membantu, kapan ia mengganggu, dan mengapa 200ms adalah batas kesabaran manusia.",
      excerpt: "Kapan tooltip membantu, kapan ia mengganggu, dan mengapa 200ms adalah batas kesabaran manusia.",
      content: `<p>Tooltip yang baik tidak berteriak. Ia hadir saat dibutuhkan, lalu hilang.</p><p>Pada awalnya saya pikir tooltip itu sederhana — hover, tampilkan teks, selesai. Ternyata: timing-nya susah, posisinya rumit, aksesibilitasnya nyaris selalu salah.</p>`,
      category: "Desain Produk",
      readMinutes: 8,
      authorId: sari.id,
      publishedAt: new Date("2026-05-08"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: "Glosarium sebagai struktur data, bukan sekadar daftar kata",
      slug: "glosarium-sebagai-graf",
      subtitle: "Mengapa kami memilih graf alih-alih tabel datar untuk menyimpan istilah.",
      excerpt: "Mengapa kami memilih graf alih-alih tabel datar untuk menyimpan istilah, definisi, dan rujukannya.",
      content: `<p>Awalnya glosarium kami hanyalah <code>Map&lt;string, string&gt;</code> — istilah ke definisi. Cukup untuk dua minggu pertama.</p><p>Lalu istilah mulai saling merujuk. Dan tabel datar tidak bisa menjelaskannya.</p>`,
      category: "Rekayasa",
      readMinutes: 14,
      authorId: yoga.id,
      publishedAt: new Date("2026-05-05"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: "Ambang batas 0.7 — sebuah angka, sebuah keputusan",
      slug: "ambang-batas-0-7",
      excerpt: "Bagaimana satu angka bisa mengubah seluruh perilaku sistem rekomendasi.",
      content: `<p>0.7 bukanlah angka magis. Ia hanyalah angka yang kebetulan bekerja.</p>`,
      category: "Riset & NLP",
      readMinutes: 6,
      authorId: andra.id,
      publishedAt: new Date("2026-05-12"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: "Bahasa Indonesia, tokenizer, dan dilema kata majemuk",
      slug: "tokenizer-bahasa-indonesia",
      excerpt: "Bagaimana memperlakukan 'rumah sakit' — dua kata atau satu konsep?",
      content: `<p>Tokenizer yang baik untuk bahasa Indonesia harus tahu bahwa "rumah sakit" bukan dua kata.</p>`,
      category: "Linguistik",
      readMinutes: 9,
      authorId: maya.id,
      publishedAt: new Date("2026-05-10"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: 'Apa yang terjadi di balik penekanan tombol "Publish"?',
      slug: "di-balik-tombol-publish",
      excerpt: "Sebuah perjalanan 12 langkah sejak Anda menekan Enter sampai artikel muncul di feed.",
      content: `<p>Tombol Publish adalah ilusi sederhana di atas mesin yang rumit.</p>`,
      category: "Rekayasa",
      readMinutes: 11,
      authorId: yoga.id,
      publishedAt: new Date("2026-05-09"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: "Redis TTL 5 menit: kompromi antara konsistensi & kecepatan",
      slug: "redis-ttl-5-menit",
      excerpt: "Mengapa kami menahan diri dari invalidasi cache real-time.",
      content: `<p>Konsistensi sempurna mahal. Cache 5 menit cukup.</p>`,
      category: "Rekayasa",
      readMinutes: 5,
      authorId: bima.id,
      publishedAt: new Date("2026-05-07"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: "Saya menulis 2.000 kata, mesin menemukan 23 rujukan",
      slug: "saya-menulis-2000-kata",
      excerpt: "Catatan personal tentang menyerah pada sugesti algoritma.",
      content: `<p>Saya tidak pernah menyangka mesin akan tahu lebih banyak tentang tulisan saya daripada saya sendiri.</p>`,
      category: "Catatan Pribadi",
      readMinutes: 4,
      authorId: sari.id,
      publishedAt: new Date("2026-05-05"),
      status: PostStatus.PUBLISHED,
    },
    {
      title: "Glosarium yang tumbuh sendiri — pengalaman 6 bulan",
      slug: "glosarium-tumbuh-sendiri",
      excerpt: "Refleksi setelah membiarkan sistem mendefinisikan istilahnya sendiri.",
      content: `<p>Enam bulan, 87 istilah. Tidak satu pun saya tambahkan secara manual.</p>`,
      category: "Esai Panjang",
      readMinutes: 18,
      authorId: andra.id,
      publishedAt: new Date("2026-05-03"),
      status: PostStatus.PUBLISHED,
    },
  ];

  for (const p of posts) {
    await prisma.post.create({ data: p });
  }

  console.log("✓ Seed selesai:");
  console.log(`  - ${5} pengguna`);
  console.log(`  - ${terms.length} istilah glosarium`);
  console.log(`  - ${posts.length} artikel`);
  console.log(`  - ${tagNames.length} tag`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
