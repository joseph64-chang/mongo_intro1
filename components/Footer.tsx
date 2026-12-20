import Link from "next/link";

const columns = [
  {
    title: "目錄",
    items: [
      { label: "代表水果", href: "/#fruits" },
      { label: "產季表", href: "/#calendar" },
      { label: "島嶼風土", href: "/#about" },
      { label: "部落格", href: "/blog" },
    ],
  },
  {
    title: "夏天吃",
    items: [
      { label: "愛文芒果", href: "/#mango" },
      { label: "玉荷包", href: "/#lychee" },
      { label: "金鑽鳳梨", href: "/#pineapple" },
    ],
  },
  {
    title: "冬天吃",
    items: [
      { label: "黑珍珠蓮霧", href: "/#wax-apple" },
      { label: "鳳梨釋迦", href: "/#atemoya" },
      { label: "北蕉", href: "/#banana" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 sm:pt-24">
        <p className="font-serif text-4xl font-black leading-tight sm:text-7xl">
          吃當季，
          <br />
          <span className="text-paper/40">吃在地。</span>
        </p>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/15 pt-10 sm:mt-20 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <p className="font-serif text-lg font-bold tracking-wider">寶島果香</p>
            <p className="mt-3 text-sm leading-6 text-paper/50">
              一本關於台灣水果的
              <br />
              小小線上誌。
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs text-paper/40">{col.title}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-paper/80 transition hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 text-xs sm:mt-16 sm:flex-row sm:items-center sm:justify-between text-paper/40">
          <p>© 2026 寶島果香・課堂練習作品</p>
          <a href="#top" className="transition hover:text-paper">
            回到頂端 ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
