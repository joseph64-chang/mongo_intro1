import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Parallax from "@/components/Parallax";
import { formatDate, getFruit, getPost, posts, postsOf } from "@/lib/blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: `${post.title}｜寶島果香`, description: post.excerpt };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const fruit = getFruit(post.fruit)!;

  const related = postsOf(post.fruit).filter((p) => p.slug !== post.slug);
  const index = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(index + 1) % posts.length];

  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <Header />

      <main className="flex-1">
        <article>
          {/* ── 標題 ── */}
          <header className="mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-16">
            <nav aria-label="麵包屑" className="text-sm text-ink/50">
              <Link href="/blog" className="hover:text-ink">
                部落格
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/blog#${fruit.id}`} className="hover:text-ink">
                {fruit.name}
              </Link>
            </nav>
            <h1 className="mt-6 font-serif text-3xl font-black leading-[1.25] tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-6 text-base leading-8 text-ink/70 sm:text-lg sm:leading-9">{post.excerpt}</p>
            <p className="mt-6 text-sm text-ink/50">
              寶島果香編輯部・{formatDate(post.date)}・{post.mins} 分鐘閱讀
            </p>
          </header>

          {/* ── 封面 ── */}
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div
              className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9]"
              style={{ backgroundColor: fruit.color }}
            >
              <Parallax speed={0.12} limit={90} className="absolute inset-x-0 -inset-y-[25%]">
                <Image
                  src={post.cover}
                  alt={post.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: post.pos }}
                />
              </Parallax>
            </div>
          </div>

          {/* ── 內文 ── */}
          <div className="mx-auto max-w-3xl px-4 pb-8 pt-10 sm:px-6 sm:pt-16">
            {post.sections.map((s) => (
              <section key={s.h} className="mt-10 first:mt-0 sm:mt-14">
                <h2 className="border-t border-ink/15 pt-6 font-serif text-2xl font-bold sm:text-3xl">{s.h}</h2>
                {s.p.map((para, i) => (
                  <p key={i} className="mt-5 text-base leading-8 text-ink/80 sm:text-lg sm:leading-10">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>

        {/* ── 同系列 ── */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
            <h2 className="font-serif text-2xl font-black sm:text-3xl">更多{fruit.name}的文章</h2>
            <Link href="/blog" className="text-sm text-ink/50 transition hover:text-ink">
              全部文章 →
            </Link>
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: fruit.color }}>
                  <Image
                    src={r.cover}
                    alt={r.coverAlt}
                    fill
                    sizes="(min-width: 640px) 480px, 100vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-105"
                    style={{ objectPosition: r.pos }}
                  />
                </div>
                <p className="mt-4 text-xs text-ink/50">
                  {formatDate(r.date)}・{r.mins} 分鐘閱讀
                </p>
                <h3 className="mt-2 font-serif text-xl font-bold leading-snug group-hover:underline group-hover:underline-offset-4">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>

          <Link
            href={`/blog/${next.slug}`}
            className="mt-14 flex items-center justify-between gap-6 border-y border-ink/15 py-6 transition hover:bg-ink/[0.03]"
          >
            <span className="text-sm text-ink/50">下一篇</span>
            <span className="flex-1 truncate text-right font-serif text-lg font-bold sm:text-xl">{next.title} →</span>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
