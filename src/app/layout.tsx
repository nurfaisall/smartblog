import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { IconSprite } from "@/components/icons/IconSprite";
import { AppShell } from "@/components/layout/AppShell";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartBlog — Wiki & Blog Cerdas",
  description:
    "Blog pribadi cerdas dengan auto-linking semantik dan glosarium dinamis otomatis.",
};

async function getCounts() {
  try {
    const [postsCount, glossaryCount, authorsCount] = await Promise.all([
      prisma.post.count({ where: { status: "PUBLISHED" } }),
      prisma.glossaryTerm.count(),
      prisma.user.count(),
    ]);
    return { postsCount, glossaryCount, authorsCount };
  } catch {
    return { postsCount: 0, glossaryCount: 0, authorsCount: 0 };
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const counts = await getCounts();

  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..600&family=Work+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <IconSprite />
        <div className="app">
          <AppShell {...counts}>{children}</AppShell>
          <Footer />
        </div>
      </body>
    </html>
  );
}
