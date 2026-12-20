import Link from "next/link";
import { GreetingBadge } from "./WelcomeGate";

const links = [
  { href: "/#fruits", label: "水果" },
  { href: "/#calendar", label: "產季" },
  { href: "/#about", label: "風土" },
  { href: "/#game", label: "遊戲" },
  { href: "/blog", label: "部落格" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-serif text-lg font-black tracking-wider sm:text-xl">寶島果香</span>
          <span className="hidden text-xs text-ink/50 sm:inline">台灣水果誌・第一期</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm sm:gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative py-2 text-ink/70 transition hover:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition hover:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
          <GreetingBadge />
        </nav>
      </div>
    </header>
  );
}
