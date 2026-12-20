import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import MangoGame from "@/components/MangoGame";
import SubscribeForm from "@/components/SubscribeForm";
import { HeroGreeting } from "@/components/WelcomeGate";

export const metadata: Metadata = {
  title: "寶島果香666｜台灣水果誌",
  description: "認識台灣一年四季的代表水果：產地、產季與風味。",
};

type Fruit = {
  id: string;
  name: string;
  latin: string;
  variety: string;
  origin: string;
  season: string;
  months: number[];
  desc: string;
  color: string; // 主色
  tone: string; // 色塊上大字的顏色
  image: string; // public/images 內的照片
  alt: string;
  pos?: string; // 裁切時的焦點位置
  gallery?: { src: string; alt: string; pos?: string }[]; // 有多張照片時，以 2×2 區塊顯示
};

const fruits: Fruit[] = [
  {
    id: "mango",
    name: "芒果",
    latin: "Mangifera indica",
    variety: "愛文",
    origin: "台南玉井・屏東枋山",
    season: "五月至八月",
    months: [5, 6, 7, 8],
    desc: "果肉細緻、香氣飽滿，切成花刀鋪上剉冰，是台灣夏天最理直氣壯的甜。",
    color: "#F0A23B",
    tone: "#D9822B",
    image: "/images/mango-2.jpg",
    alt: "切成花刀的愛文芒果果肉",
    gallery: [
      { src: "/images/mango-2.jpg", alt: "切成花刀的愛文芒果果肉", pos: "50% 65%" },
      { src: "/images/mango-4.jpg", alt: "堆疊在一起、紅黃相間的愛文芒果", pos: "50% 38%" },
      { src: "/images/mango-1.jpg", alt: "掛在枝頭、沾著水珠的芒果", pos: "50% 52%" },
      { src: "/images/mango-3.jpg", alt: "竹籃裡裝滿的黃色芒果與切開的果肉", pos: "50% 45%" },
    ],
  },
  {
    id: "pineapple",
    name: "鳳梨",
    latin: "Ananas comosus",
    variety: "金鑽",
    origin: "屏東・嘉義・台南關廟",
    season: "三月至八月",
    months: [3, 4, 5, 6, 7, 8],
    desc: "甜度高而酸度低，纖維細到連果心都能入口；台語諧音「旺來」，討個好彩頭。",
    color: "#E9CB5A",
    tone: "#D4B03C",
    image: "/images/pineapple.jpg",
    alt: "長在植株上的鳳梨",
  },
  {
    id: "lychee",
    name: "荔枝",
    latin: "Litchi chinensis",
    variety: "玉荷包",
    origin: "高雄大樹",
    season: "五月至六月",
    months: [5, 6],
    desc: "果核小、果肉厚，清甜裡帶一點花香。產季只有短短幾週，錯過就得再等一年。",
    color: "#C23A4B",
    tone: "#A42D3D",
    image: "/images/lychee.jpg",
    alt: "荔枝帶殼果實、剝開的果肉與果核",
  },
  {
    id: "banana",
    name: "香蕉",
    latin: "Musa acuminata",
    variety: "北蕉",
    origin: "高雄旗山・屏東",
    season: "全年",
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    desc: "曾讓台灣贏得「香蕉王國」之名。口感Ｑ軟、香而不膩，一年四季都買得到。",
    color: "#EED977",
    tone: "#DCC35A",
    image: "/images/banana.jpg",
    alt: "一大堆成熟的香蕉",
  },
  {
    id: "atemoya",
    name: "釋迦",
    latin: "Annona × atemoya",
    variety: "鳳梨釋迦",
    origin: "台東",
    season: "八月至隔年三月",
    months: [8, 9, 10, 11, 12, 1, 2, 3],
    desc: "外型如佛頭而得名，果肉綿密得像冰淇淋。台東的日照與溫差，養出它的濃甜。",
    color: "#93A86E",
    tone: "#7A9157",
    image: "/images/atemoya.jpg",
    alt: "掛在樹枝上的釋迦果實",
    pos: "50% 65%",
  },
  {
    id: "wax-apple",
    name: "蓮霧",
    latin: "Syzygium samarangense",
    variety: "黑珍珠",
    origin: "屏東林邊・佳冬",
    season: "十二月至隔年四月",
    months: [12, 1, 2, 3, 4],
    desc: "深紅外皮亮得像上過漆，一口咬下清脆爆汁。年節前後最好吃，也最常被拿來送禮。",
    color: "#8A2236",
    tone: "#721A2C",
    image: "/images/wax-apple.jpg",
    alt: "盤中四顆深紅色的蓮霧",
  },
];

const months = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <Header />

      <main className="flex-1">
        {/* ── 主視覺 ── */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-16 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="text-sm text-ink/50">臺灣水果誌　Vol. 01</p>
            <HeroGreeting />
            <h1 className="mt-5 font-serif text-5xl font-black leading-[1.15] tracking-tight sm:mt-6 sm:text-7xl lg:text-8xl">
              福爾摩沙的甜
              <br />
              按季節抵達
            </h1>
            <p className="mt-8 max-w-md text-base leading-8 text-ink/70 sm:mt-10 sm:text-lg sm:leading-9">
              北回歸線穿過這座島，熱帶與亞熱帶在此交會。
              從春天的鳳梨到冬天的蓮霧，台灣幾乎每個月，都有一種水果正好成熟。
            </p>
          </div>

          {/* 色塊與玻璃圓片：玻璃會把後面的顏色折射成柔和的光 */}
          <div className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-md lg:col-span-5">
            <Parallax mode="scroll" speed={0.1} limit={220} className="absolute left-0 top-[8%] h-[62%] w-[62%] rounded-full bg-[#F0A23B]" />
            <Parallax mode="scroll" speed={0.32} limit={220} className="absolute bottom-[4%] right-[6%] h-[38%] w-[38%] rounded-full bg-[#C23A4B]" />
            <Parallax mode="scroll" speed={-0.22} limit={220} className="absolute right-[18%] top-0 h-[16%] w-[16%] rounded-full bg-[#93A86E]" />
            <Parallax mode="scroll" speed={0.18} limit={220} className="absolute bottom-[14%] left-[22%] flex h-[56%] w-[56%] flex-col justify-end overflow-hidden rounded-full border border-white/60 bg-white/20 p-[12%] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_30px_60px_-20px_rgba(29,27,22,0.35)] backdrop-blur-2xl">
              <div className="pointer-events-none absolute -left-1/4 -top-1/3 h-2/3 w-[150%] rotate-[-12deg] bg-linear-to-b from-white/70 to-transparent" />
              <p className="relative text-xs text-ink/60">夏日主角</p>
              <p className="relative mt-1 font-serif text-3xl font-black">芒果</p>
              <p className="relative mt-1 text-xs text-ink/60">五月 — 八月</p>
            </Parallax>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <dl className="grid grid-cols-3 border-y border-ink/15 py-6 text-center sm:text-left">
            {[
              ["06", "種代表水果"],
              ["12", "個月都有當季"],
              ["23.5°", "北回歸線"],
            ].map(([num, label]) => (
              <div key={label} className="sm:px-2">
                <dt className="font-serif text-3xl font-bold sm:text-4xl">{num}</dt>
                <dd className="mt-1 text-xs text-ink/50 sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── 代表水果 ── */}
        <section id="fruits" className="mx-auto max-w-6xl scroll-mt-16 px-4 pt-20 sm:px-6 sm:pt-32">
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
            <h2 className="font-serif text-3xl font-black sm:text-4xl">六種代表水果</h2>
            <p className="text-sm text-ink/50">共六種 ↓</p>
          </div>

          <div className="divide-y divide-ink/15">
            {fruits.map((f, i) => (
              <article
                key={f.id}
                id={f.id}
                className="grid scroll-mt-20 gap-8 py-10 sm:gap-10 sm:py-16 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden md:aspect-[16/9] lg:col-span-6 lg:aspect-[4/3] ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  style={{ backgroundColor: f.gallery ? undefined : f.color }}
                >
                  {f.gallery ? (
                    // 2×2 圖片區塊，各格視差速度略有不同
                    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1.5 sm:gap-2">
                      {f.gallery.map((g, n) => (
                        <div key={g.src} className="relative overflow-hidden">
                          <Parallax
                            speed={n % 2 === 0 ? 0.08 : -0.08}
                            limit={30}
                            className="absolute inset-x-0 -inset-y-[26%]"
                          >
                            <Image
                              src={g.src}
                              alt={g.alt}
                              fill
                              sizes="(min-width: 1024px) 280px, 50vw"
                              className="object-cover"
                              style={{ objectPosition: g.pos }}
                              loading={i === 0 && n < 2 ? "eager" : "lazy"}
                            />
                          </Parallax>
                        </div>
                      ))}
                    </div>
                  ) : (
                    // 照片比外框高 60%，捲動時在框內緩慢位移
                    <Parallax speed={0.16} limit={110} className="absolute inset-x-0 -inset-y-[30%]">
                      <Image
                        src={f.image}
                        alt={f.alt}
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover"
                        style={{ objectPosition: f.pos }}
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                    </Parallax>
                  )}
                  <div className="absolute left-3 top-3 z-10 rounded-full border sm:left-5 sm:top-5 border-white/50 bg-white/25 px-4 py-1.5 text-xs text-ink backdrop-blur-md">
                    {f.season}
                  </div>
                </div>

                <Reveal className="flex flex-col justify-center lg:col-span-6" delay={100}>
                  <p className="font-serif text-sm text-ink/40">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-serif text-4xl font-black sm:text-6xl">{f.name}</h3>
                  <p className="mt-2 text-sm italic text-ink/50">{f.latin}</p>
                  <p className="mt-6 max-w-md text-base leading-8 text-ink/75 sm:mt-8 sm:text-lg sm:leading-9 md:max-w-xl">{f.desc}</p>
                  <dl className="mt-8 max-w-md divide-y divide-ink/10 border-y border-ink/10 text-sm">
                    {[
                      ["品種", f.variety],
                      ["產地", f.origin],
                      ["產季", f.season],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between py-3">
                        <dt className="text-ink/50">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </article>
            ))}
          </div>
        </section>

        {/* ── 產季表 ── */}
        <section id="calendar" className="mx-auto max-w-6xl scroll-mt-16 px-4 pt-20 sm:px-6 sm:pt-32">
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
            <h2 className="font-serif text-3xl font-black sm:text-4xl">產季表</h2>
            <p className="text-sm text-ink/50"><span className="sm:hidden">左右滑動 →</span><span className="hidden sm:inline">月份</span></p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr className="text-ink/40">
                  <th className="sticky left-0 z-10 w-20 bg-paper py-4 text-left font-normal sm:w-32" />
                  {months.map((m) => (
                    <th key={m} className="py-4 text-center font-normal">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fruits.map((f) => (
                  <tr key={f.id} className="border-t border-ink/10">
                    <td className="sticky left-0 z-10 bg-paper py-5 pr-2">
                      <a href={`#${f.id}`} className="font-serif text-base font-bold hover:underline">
                        {f.name}
                      </a>
                    </td>
                    {months.map((m, idx) => {
                      const on = f.months.includes(idx + 1);
                      const prev = f.months.includes(idx === 0 ? 12 : idx);
                      const next = f.months.includes(idx === 11 ? 1 : idx + 2);
                      return (
                        <td key={m} className="py-5">
                          {on && (
                            <div
                              className={`h-2 sm:h-2.5 ${prev && idx !== 0 ? "" : "ml-1.5 rounded-l-full"} ${
                                next && idx !== 11 ? "" : "mr-1.5 rounded-r-full"
                              }`}
                              style={{ backgroundColor: f.color }}
                            />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <MangoGame />

        {/* ── 風土 ── */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6 sm:py-32">
          <div className="grid gap-10 sm:gap-16 lg:grid-cols-12">
            <h2 className="font-serif text-3xl font-black leading-tight sm:text-5xl lg:col-span-5">
              為什麼
              <br />
              台灣水果
              <br />
              特別甜？
            </h2>
            <ol className="space-y-8 sm:space-y-12 lg:col-span-7">
              {[
                ["氣候", "北回歸線橫越島嶼中央，南部熱帶、北部亞熱帶，加上三千公尺的高山，讓一座小島擁有好幾種氣候。"],
                ["技術", "嫁接、育種與產期調節技術成熟，果農一代代改良，培育出更甜、更耐放的品種。"],
                ["距離", "從果園到市場往往不到一天，水果能在樹上熟透才採收，甜味自然來得完整。"],
              ].map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[3rem_1fr] border-t border-ink/15 pt-6">
                  <span className="font-serif text-sm text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-2xl font-bold">{title}</h3>
                    <p className="mt-3 leading-8 text-ink/70">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <SubscribeForm />
      </main>

      <Footer />
    </div>
  );
}
