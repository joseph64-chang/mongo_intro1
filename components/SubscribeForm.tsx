"use client";

import { useState, type FormEvent } from "react";
import { validateEmail } from "@/lib/email";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const problem = validateEmail(email);
    if (problem) {
      setState("idle");
      setMsg(problem);
      return;
    }
    setState("sending");
    setMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "送出失敗");
      setState("done");
      setMsg(data.duplicate ? "這個 Email 已經在名單上了！" : "謝謝！已加入名單。");
      setEmail("");
    } catch (err) {
      setState("idle");
      setMsg(err instanceof Error ? err.message : "送出失敗，請稍後再試");
    }
  }

  return (
    <section id="join" className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-20 sm:px-6 sm:pb-32">
      <div className="grid gap-8 border-y border-ink/15 py-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <h2 className="font-serif text-3xl font-black sm:text-4xl">加入名單</h2>
          <p className="mt-3 text-sm leading-7 text-ink/60">
            留下 Email，有新一期的台灣水果誌時通知你。僅作名單紀錄，不會公開。
          </p>
        </div>
        <form onSubmit={onSubmit} className="lg:col-span-6" noValidate>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="join-email" className="sr-only">Email</label>
            <input
              id="join-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (msg) setMsg("");
              }}
              aria-invalid={state === "idle" && !!msg}
              className="min-w-0 flex-1 border border-ink/25 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-ink"
            />
            <button
              type="submit"
              disabled={state === "sending"}
              className="rounded-full bg-ink px-8 py-3 text-sm text-paper transition hover:opacity-85 disabled:opacity-50"
            >
              {state === "sending" ? "送出中…" : "加入"}
            </button>
          </div>
          <p role="status" className={`mt-3 min-h-5 text-sm ${state === "done" ? "text-ink/70" : "text-[#A42D3D]"}`}>
            {msg}
          </p>
        </form>
      </div>
    </section>
  );
}
