"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DURATION = 15; // 秒
const W = 640;
const H = 360;

type Mango = { x: number; y: number; vx: number; vy: number; r: number; kind: "normal" | "gold" | "bad"; born: number };
type Pop = { x: number; y: number; text: string; t: number };

export default function MangoGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"idle" | "playing" | "over">("idle");
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [best, setBest] = useState(0);
  const game = useRef({ mangos: [] as Mango[], pops: [] as Pop[], score: 0, start: 0, lastSpawn: 0, hits: 0, shots: 0 });
  const [acc, setAcc] = useState(0);

  const start = useCallback(() => {
    const g = game.current;
    g.mangos = [];
    g.pops = [];
    g.score = 0;
    g.hits = 0;
    g.shots = 0;
    g.start = performance.now();
    g.lastSpawn = 0;
    setScore(0);
    setLeft(DURATION);
    setPhase("playing");
  }, []);

  // 遊戲迴圈
  useEffect(() => {
    if (phase !== "playing") return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const g = game.current;
    let raf = 0;
    let prev = performance.now();

    const spawn = (now: number) => {
      const r = 22 + Math.random() * 16;
      const roll = Math.random();
      const kind: Mango["kind"] = roll < 0.1 ? "gold" : roll < 0.25 ? "bad" : "normal";
      const fromLeft = Math.random() < 0.5;
      g.mangos.push({
        x: fromLeft ? -r : W + r,
        y: 60 + Math.random() * (H - 140),
        vx: (fromLeft ? 1 : -1) * (90 + Math.random() * 130 + (kind === "gold" ? 80 : 0)),
        vy: (Math.random() - 0.5) * 60,
        r,
        kind,
        born: now,
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const elapsed = (now - g.start) / 1000;
      const remain = Math.max(0, DURATION - elapsed);
      setLeft(Math.ceil(remain));

      const interval = 650 - Math.min(elapsed, DURATION) * 20;
      if (now - g.lastSpawn > interval) {
        g.lastSpawn = now;
        spawn(now);
      }
      for (const m of g.mangos) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < 40 || m.y > H - 40) m.vy *= -1;
      }
      g.mangos = g.mangos.filter((m) => m.x > -60 && m.x < W + 60);
      g.pops = g.pops.filter((p) => now - p.t < 700);

      // 繪製
      ctx.clearRect(0, 0, W, H);
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#FBE3B0");
      sky.addColorStop(1, "#F3EEE4");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const m of g.mangos) {
        ctx.save();
        ctx.translate(m.x, m.y);
        if (m.kind === "gold") {
          ctx.shadowColor = "#F0A23B";
          ctx.shadowBlur = 18;
        }
        if (m.kind === "bad") ctx.globalAlpha = 0.55;
        ctx.font = `${m.r * 2}px serif`;
        ctx.fillText(m.kind === "bad" ? "🥭" : "🥭", 0, 2);
        if (m.kind === "bad") {
          ctx.globalAlpha = 1;
          ctx.font = `${m.r}px serif`;
          ctx.fillText("🤢", 0, 0);
        }
        if (m.kind === "gold") {
          ctx.font = `${m.r * 0.9}px serif`;
          ctx.fillText("✨", m.r * 0.6, -m.r * 0.6);
        }
        ctx.restore();
      }
      ctx.font = "bold 22px sans-serif";
      for (const p of g.pops) {
        ctx.globalAlpha = 1 - (now - p.t) / 700;
        ctx.fillStyle = p.text.startsWith("-") ? "#A42D3D" : "#1d1b16";
        ctx.fillText(p.text, p.x, p.y - (now - p.t) / 25);
      }
      ctx.globalAlpha = 1;

      if (remain <= 0) {
        setScore(g.score);
        setAcc(g.shots ? Math.round((g.hits / g.shots) * 100) : 0);
        setBest((b) => Math.max(b, g.score));
        setPhase("over");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const shoot = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phase !== "playing") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    const g = game.current;
    g.shots++;
    // 由上往下找最前面（最後畫）的命中目標
    for (let i = g.mangos.length - 1; i >= 0; i--) {
      const m = g.mangos[i];
      if (Math.hypot(m.x - x, m.y - y) <= m.r * 1.1) {
        const pts = m.kind === "gold" ? 5 : m.kind === "bad" ? -2 : m.r < 28 ? 2 : 1;
        g.score = Math.max(0, g.score + pts);
        g.hits++;
        g.pops.push({ x: m.x, y: m.y, text: pts > 0 ? `+${pts}` : `${pts}`, t: performance.now() });
        g.mangos.splice(i, 1);
        setScore(g.score);
        return;
      }
    }
    g.pops.push({ x, y, text: "✕", t: performance.now() });
  };

  return (
    <section id="game" className="mx-auto max-w-6xl scroll-mt-16 px-4 pt-20 sm:px-6 sm:pt-32">
      <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
        <h2 className="font-serif text-3xl font-black sm:text-4xl">射擊芒果</h2>
        <p className="text-sm text-ink/50">15 秒・純屬娛樂</p>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
        <div className="relative lg:col-span-8">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onPointerDown={shoot}
            className="aspect-[16/9] w-full touch-none select-none border border-ink/15 bg-paper"
            style={{ cursor: phase === "playing" ? "crosshair" : "default" }}
          />
          {phase !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-paper/80 text-center backdrop-blur-sm">
              {phase === "over" ? (
                <>
                  <p className="text-sm text-ink/60">時間到！</p>
                  <p className="font-serif text-6xl font-black">{score} 分</p>
                  <p className="text-sm text-ink/60">命中率 {acc}%　・　最高分 {best}</p>
                </>
              ) : (
                <p className="max-w-xs text-sm leading-7 text-ink/70">
                  點擊飛過的芒果得分。金色芒果 +5，小顆 +2，
                  <br />
                  噁心的芒果（🤢）扣 2 分。
                </p>
              )}
              <button
                type="button"
                onClick={start}
                className="mt-2 rounded-full bg-ink px-8 py-3 text-sm text-paper transition hover:opacity-85"
              >
                {phase === "over" ? "再玩一次" : "開始遊戲"}
              </button>
            </div>
          )}
        </div>

        <dl className="grid grid-cols-2 divide-x divide-ink/15 border-y border-ink/15 py-4 text-center lg:col-span-4 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:text-left">
          <div className="lg:py-4">
            <dt className="text-xs text-ink/50">得分</dt>
            <dd className="font-serif text-5xl font-black tabular-nums">{score}</dd>
          </div>
          <div className="lg:py-4">
            <dt className="text-xs text-ink/50">剩餘時間</dt>
            <dd className="font-serif text-5xl font-black tabular-nums">{phase === "idle" ? DURATION : left}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
