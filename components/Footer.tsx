"use client";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t-4 border-neo-black bg-neo-yellow py-10 px-6 font-neo">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        {/* 左側：ロゴとコピーライト */}
        <div className="flex items-center gap-4">
          <span className="text-xl font-black uppercase tracking-tighter text-neo-black md:text-2xl">
            MINAMI MORITA © 2026
          </span>
        </div>

        {/* 右側：TOPへ戻るボタン */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 bg-neo-black px-6 py-3 text-sm font-black text-white transition-all hover:-translate-y-1 active:translate-y-0 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]"
        >
          TOP
          <ArrowUp
            size={18}
            className="transition-transform group-hover:-translate-y-1"
          />
        </button>
      </div>
    </footer>
  );
}
