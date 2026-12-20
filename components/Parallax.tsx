"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children?: ReactNode;
  className?: string;
  /**
   * 位移速度（相對於捲動距離）。
   * 正值：元素比頁面慢（往下飄）；負值：往上飄。
   */
  speed: number;
  /**
   * "center"：以元素經過視窗中央時為 0（適合卡片內的照片）。
   * "scroll"：以頁面頂端為 0（適合首屏裝飾）。
   */
  mode?: "center" | "scroll";
  /** 位移上限（px），避免露出邊緣 */
  limit?: number;
};

export default function Parallax({ children, className, speed, mode = "center", limit = 80 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = mode === "scroll";
    let frame = 0;

    const update = () => {
      frame = 0;
      let y: number;
      if (mode === "scroll") {
        y = window.scrollY * speed;
      } else {
        const rect = el.getBoundingClientRect();
        const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
        y = -offset * speed;
      }
      y = Math.max(-limit, Math.min(limit, y));
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };

    // 只在畫面附近時更新，省效能
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onScroll();
      },
      { rootMargin: "20% 0px" },
    );
    if (mode === "center") io.observe(el);

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed, mode, limit]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
