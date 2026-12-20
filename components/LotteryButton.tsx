"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WIN_RATE = 0.1; // 1 成機率

const reelFruits = [
  { name: "芒果", color: "#F0A23B" },
  { name: "鳳梨", color: "#E9CB5A" },
  { name: "荔枝", color: "#C23A4B" },
  { name: "香蕉", color: "#EED977" },
  { name: "釋迦", color: "#93A86E" },
  { name: "蓮霧", color: "#8A2236" },
];

type Phase = "idle" | "spinning" | "done";

/** 0 ≤ x < 1 的亂數；優先使用密碼學等級的亂數來源 */
function random() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] / 2 ** 32;
}

const randInt = (n: number) => Math.floor(random() * n);

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 4; i++) s += chars[randInt(chars.length)];
  return `FRUIT90-${s}`;
}

export default function LotteryButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timers = useRef<number[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [reels, setReels] = useState<number[]>([0, 1, 2]);
  const [won, setWon] = useState(false);
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [draws, setDraws] = useState(0);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => {
      window.clearInterval(t);
      window.clearTimeout(t);
    });
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const open = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  const close = () => {
    clearTimers();
    dialogRef.current?.close();
  };

  // <dialog> 以 Esc、點背景或按鈕關閉時，都會觸發 close 事件
  const onClosed = () => {
    clearTimers();
    document.documentElement.style.overflow = "";
    setPhase("idle");
    setReels([0, 1, 2]);
    setCopied(false);
    setCopyFailed(false);
  };

  const draw = () => {
    if (phase === "spinning") return;
    clearTimers();
    setCopied(false);
    setCopyFailed(false);

    // 先決定結果，動畫只是演出
    const win = random() < WIN_RATE;
    let final: number[];
    if (win) {
      const f = randInt(reelFruits.length);
      final = [f, f, f];
    } else {
      do {
        final = [randInt(reelFruits.length), randInt(reelFruits.length), randInt(reelFruits.length)];
      } while (final[0] === final[1] && final[1] === final[2]);
    }

    const finish = () => {
      setReels(final);
      setWon(win);
      setCode(win ? makeCode() : "");
      setDraws((n) => n + 1);
      setPhase("done");
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    setPhase("spinning");
    const stopAt = [900, 1400, 1900];
    const stopped = [false, false, false];
    const tick = window.setInterval(() => {
      setReels((prev) => prev.map((v, i) => (stopped[i] ? final[i] : (v + 1 + randInt(2)) % reelFruits.length)));
    }, 90);
    timers.current.push(tick);
    stopAt.forEach((ms, i) => {
      timers.current.push(
        window.setTimeout(() => {
          stopped[i] = true;
          setReels((prev) => prev.map((v, j) => (j === i ? final[i] : v)));
          if (i === 2) {
            window.clearInterval(tick);
            window.setTimeout(finish, 350);
          }
        }, ms),
      );
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyFailed(false);
      setCopied(true);
    } catch {
      // 非 HTTPS 或瀏覽器不允許時，改成請使用者自行複製
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm text-paper shadow-[0_10px_30px_-8px_rgba(29,27,22,0.6)] transition hover:-translate-y-0.5 hover:bg-[#C23A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:bottom-6 sm:right-6 sm:px-5"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
          <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
        </svg>
        <span>試試手氣</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={onClosed}
        onClick={(e) => {
          // 點到背景（dialog 本身）才關閉
          if (e.target === dialogRef.current) close();
        }}
        aria-labelledby="lottery-title"
        className="m-auto w-[calc(100%-2rem)] max-w-sm overflow-hidden bg-paper p-0 text-ink shadow-[0_40px_80px_-20px_rgba(29,27,22,0.55)] backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
      >
        <div className="relative px-6 pb-7 pt-8 sm:px-8">
          <button
            type="button"
            onClick={close}
            aria-label="關閉"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-ink/50 transition hover:bg-ink/10 hover:text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <p className="text-xs text-ink/50">寶島果香　幸運抽</p>
          <h2 id="lottery-title" className="mt-2 font-serif text-3xl font-black leading-tight">
            三格轉成同一種水果，
            <br />
            水果 9 折！
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink/60">中獎機率 10%。按下按鈕，看看今天的手氣。</p>

          {/* 三個轉輪 */}
          <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden>
            {reels.map((r, i) => {
              const f = reelFruits[r];
              return (
                <div
                  key={i}
                  className={`flex h-24 items-center justify-center font-serif text-3xl font-black transition-colors duration-100 ${
                    phase === "spinning" ? "opacity-80" : ""
                  } ${f.name === "荔枝" || f.name === "蓮霧" ? "text-paper" : "text-ink"}`}
                  style={{ backgroundColor: f.color }}
                >
                  {phase === "idle" ? "?" : f.name}
                </div>
              );
            })}
          </div>

          {/* 結果 */}
          <div className="mt-5 min-h-[6.5rem]" role="status" aria-live="polite">
            {phase === "spinning" && <p className="pt-6 text-center text-sm text-ink/50">轉動中…</p>}

            {phase === "done" && won && (
              <div className="border border-dashed border-ink/40 bg-white/40 p-4 text-center">
                <p className="font-serif text-xl font-black">恭喜中獎！水果 9 折優惠券</p>
                <p className="mt-2 select-all font-mono text-2xl font-bold tracking-widest">{code}</p>
                <button
                  type="button"
                  onClick={copy}
                  className="mt-3 text-sm underline underline-offset-4 transition hover:text-[#C23A4B]"
                >
                  {copied ? "已複製 ✓" : copyFailed ? "無法自動複製，請手動選取上方優惠碼" : "複製優惠碼"}
                </button>
              </div>
            )}

            {phase === "done" && !won && (
              <div className="pt-3 text-center">
                <p className="font-serif text-xl font-black">差一點點！</p>
                <p className="mt-1 text-sm text-ink/60">這次沒有中獎，再試一次吧。</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={draw}
            disabled={phase === "spinning"}
            className="mt-4 w-full bg-ink py-3.5 text-paper transition hover:bg-[#C23A4B] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {phase === "idle" ? "開始抽獎" : phase === "spinning" ? "抽獎中…" : "再抽一次"}
          </button>

          <p className="mt-4 text-center text-xs text-ink/40">
            {draws > 0 ? `本次已抽 ${draws} 次・` : ""}示範用小遊戲，優惠碼尚未串接結帳
          </p>
        </div>
      </dialog>
    </>
  );
}
