"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";

const CHANGE_EVENT = "baodao:name-change";
const ASK_EVENT = "baodao:ask-name";
const MAX_LEN = 12;

const KEY = "baodao:name"; // localStorage：記住名稱，下次進站直接顯示

// 「先逛逛」只在這次頁面載入期間有效（不寫入任何儲存空間）
const memory = { skipped: false };

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb); // 其他分頁修改時同步
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

function readName(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return ""; // 瀏覽器停用儲存空間（如部分隱私模式）時，視為沒有名稱
  }
}

function saveName(name: string) {
  try {
    if (name) localStorage.setItem(KEY, name);
    else localStorage.removeItem(KEY);
  } catch {
    /* 無法儲存時忽略，本次仍可正常使用 */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** 伺服器端與水合前為 null，水合後為名稱（沒有則為空字串） */
export function useVisitorName(): string | null {
  return useSyncExternalStore(subscribe, readName, () => null);
}

// ── 頁首的小問候：點一下可以更改名稱 ──
export function GreetingBadge() {
  const name = useVisitorName();
  if (!name) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(ASK_EVENT))}
      title="更改名稱"
      className="hidden max-w-[10rem] truncate border-l border-ink/15 pl-6 text-ink/70 transition hover:text-ink md:block"
    >
      嗨，{name}
    </button>
  );
}

// ── 首頁主視覺上的歡迎語 ──
export function HeroGreeting() {
  const name = useVisitorName();
  if (!name) return null;
  return (
    <p className="mt-3 font-serif text-lg font-bold text-ink/80 sm:text-xl">
      歡迎光臨，<span className="underline decoration-[#F0A23B] decoration-2 underline-offset-4">{name}</span>
    </p>
  );
}

// ── 進站時詢問名稱的對話框，以及歡迎提示 ──
export default function WelcomeGate() {
  const name = useVisitorName();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const checked = useRef(false);
  const [value, setValue] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const showToast = (text: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(text);
    toastTimer.current = window.setTimeout(() => setToast(null), 4500);
  };

  const openDialog = (prefill: string) => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    setValue(prefill);
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    inputRef.current?.focus();
  };

  // 進站時：沒有記住的名稱就詢問；已有名稱就直接顯示並打招呼
  // 稍微延遲，讓頁面先畫出來再彈出，也避免在 effect 內同步 setState
  useEffect(() => {
    if (name === null || checked.current) return;
    checked.current = true;
    const t = window.setTimeout(() => {
      if (name) showToast(`歡迎回來，${name}！`);
      else if (!memory.skipped) openDialog("");
    }, 400);
    return () => window.clearTimeout(t);
  }, [name]);

  // 頁首「嗨，XXX」按下後重新開啟
  useEffect(() => {
    const onAsk = () => openDialog(readName());
    window.addEventListener(ASK_EVENT, onAsk);
    return () => {
      window.removeEventListener(ASK_EVENT, onAsk);
      window.clearTimeout(toastTimer.current);
    };
  }, []);

  const onClosed = () => {
    document.documentElement.style.overflow = "";
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim().slice(0, MAX_LEN);
    if (!v) {
      inputRef.current?.focus();
      return;
    }
    saveName(v);
    dialogRef.current?.close();
    showToast(`歡迎光臨，${v}！`);
  };

  const skip = () => {
    memory.skipped = true;
    dialogRef.current?.close();
  };

  const clear = () => {
    saveName("");
    memory.skipped = true;
    dialogRef.current?.close();
  };

  return (
    <>
      <dialog
        ref={dialogRef}
        onClose={onClosed}
        onCancel={() => {
          memory.skipped = true;
        }} // 按 Esc 視同先逛逛
        aria-labelledby="welcome-title"
        className="m-auto w-[calc(100%-2rem)] max-w-sm overflow-hidden bg-paper p-0 text-ink shadow-[0_40px_80px_-20px_rgba(29,27,22,0.55)] backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
      >
        <form onSubmit={submit} className="px-6 pb-7 pt-8 sm:px-8">
          <div className="mb-5 flex gap-1.5" aria-hidden>
            {["#F0A23B", "#E9CB5A", "#C23A4B", "#93A86E", "#8A2236"].map((c) => (
              <span key={c} className="h-2 w-8" style={{ backgroundColor: c }} />
            ))}
          </div>
          <p className="text-xs text-ink/50">寶島果香　台灣水果誌</p>
          <h2 id="welcome-title" className="mt-2 font-serif text-3xl font-black leading-tight">
            歡迎光臨，
            <br />
            怎麼稱呼你？
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink/60">輸入名稱，我們會在網站上向你問好。名稱會記在這台裝置的瀏覽器裡，下次來就不用再輸入，隨時可以更改或清除。</p>

          <label htmlFor="visitor-name" className="sr-only">
            你的名稱
          </label>
          <input
            id="visitor-name"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            maxLength={MAX_LEN}
            autoComplete="nickname"
            placeholder="例如：小明"
            className="mt-6 w-full border-0 border-b-2 border-ink bg-transparent px-0 py-3 text-xl outline-none placeholder:text-ink/30 focus:border-[#C23A4B]"
          />
          <p className="mt-2 text-right text-xs text-ink/40">
            {value.length} / {MAX_LEN}
          </p>

          <button
            type="submit"
            disabled={!value.trim()}
            className="mt-4 w-full bg-ink py-3.5 text-paper transition hover:bg-[#C23A4B] disabled:cursor-not-allowed disabled:opacity-40"
          >
            開始逛逛
          </button>
          <div className="mt-4 flex items-center justify-between text-sm text-ink/50">
            <button type="button" onClick={skip} className="underline underline-offset-4 transition hover:text-ink">
              先逛逛，不用了
            </button>
            {name ? (
              <button type="button" onClick={clear} className="underline underline-offset-4 transition hover:text-ink">
                清除名稱
              </button>
            ) : null}
          </div>
        </form>
      </dialog>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="toast-in fixed left-1/2 top-20 z-50 max-w-[calc(100%-2rem)] -translate-x-1/2 bg-ink px-6 py-3 text-center font-serif text-base font-bold text-paper shadow-[0_20px_40px_-12px_rgba(29,27,22,0.6)] sm:text-lg"
        >
          {toast}
        </div>
      )}
    </>
  );
}
