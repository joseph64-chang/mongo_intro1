import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { blogFruits, formatDate, postsOf, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "部落格｜寶島果香",
  description: "芒果、鳳梨、荔枝、香蕉、釋迦、蓮霧：挑選、保存、品種與吃法的小筆記。",
};

export default function BlogIndex() {
  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <Header />

      <main className="flex-1">
        {/* ── 標題 ── */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-20">
          <p className="text-sm text-ink/50">台灣水果誌　部落格</p>
          <h1 className="mt-5 font-serif text-5xl font-black leading-[1.15] tracking-tight sm:mt-6 sm:text-7xl">
            水果筆記
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-ink/70 sm:mt-8 sm:text-lg sm:leading-9">
            怎麼挑、怎麼放、怎麼吃。六種水果，每種三篇小文章，共 {posts.length} 篇。
          </p>

          <nav aria-label="依水果跳轉" className="mt-8 flex flex-wrap gap-2 sm:mt-10">
            {blogFruits.map((f) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm transition hover:border-ink hover:bg-ink hover:text-paper"
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: f.color }} />
                {f.name}
              </a>
            ))}
          </nav>
        </section>

        {/* ── 各水果文章 ── */}
        {blogFruits.map((f, idx) => (
          <section
            key={f.id}
            id={f.id}
            className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-16 sm:px-6 sm:pb-24"
          >
            <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-sm text-ink/40">{String(idx + 1).padStart(2, "0")}</span>
                <h2 className="font-serif text-3xl font-black sm:text-4xl">{f.name}</h2>
                <span className="hidden text-sm italic text-ink/40 sm:inline">{f.latin}</span>
              </div>
              <Link href={`/#${f.id}`} className="text-sm text-ink/50 transition hover:text-ink">
                認識{f.name} →
              </Link>
            </div>

            <div className="mt-8 grid gap-x-6 gap-y-10 sm:mt-10 md:grid-cols-3">
              {postsOf(f.id).map((post, i) => (
                <Reveal key={post.slug} delay={i * 90}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <div
                      className="relative aspect-[4/3] overflow-hidden"
                      style={{ backgroundColor: f.color }}
                    >
                      <Image
                        src={post.cover}
                        alt={post.coverAlt}
                        fill
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="object-cover transition duration-700 ease-out group-hover:scale-105"
                        style={{ objectPosition: post.pos }}
                      />
                    </div>
                    <p className="mt-4 text-xs text-ink/50">
                      {formatDate(post.date)}・{post.mins} 分鐘閱讀
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug decoration-1 underline-offset-4 group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-ink/65">{post.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
}
