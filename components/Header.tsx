import { Zap } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-6 z-50 mx-auto w-full max-w-6xl px-6 font-neo">
      {/* メインのヘッダーコンテナ */}
      <div className="flex items-center justify-between border-4 border-neo-black bg-white p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        {/* 左側：ロゴエリア */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center border-2 border-neo-black bg-neo-pink text-white transition-transform group-hover:-rotate-6">
            <Zap size={24} fill="currentColor" />
          </div>
          <span className="text-xl font-black tracking-tighter text-neo-black md:text-2xl">
            MINAMI.M
          </span>
        </Link>

        {/* 中央：ナビゲーション (デスクトップ用) */}
        <nav className="hidden items-center gap-8 md:flex">
          {["WORK", "ABOUT", "CONTACT"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-black tracking-widest text-neo-black hover:text-neo-pink transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* 右側：言語切替 & HIRE ME ボタン */}
        <div className="flex items-center gap-4">
          {/* 言語切替スイッチ */}
          <div className="hidden items-center border-2 border-neo-black p-1 md:flex">
            <button className="bg-neo-orange px-3 py-1 text-[10px] font-black text-white">
              JP
            </button>
            <button className="px-3 py-1 text-[10px] font-black text-neo-black">
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
