"use client";
import { Flower } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRouter, usePathname } from "@/src/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const currentLocale = params.locale as string;

  const toggleLanguage = () => {
    const nextLocale = currentLocale === "en" ? "ja" : "en";

    router.replace(pathname, { locale: nextLocale, scroll: false });
  };

  // ヘッダーを隠すモーション
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (current > previous && current > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      className="sticky top-6 z-50 mx-auto w-full max-w-6xl px-6 font-neo"
      animate={{ y: hidden ? "-150%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* メインのヘッダーコンテナ */}
      <div className="flex items-center justify-between border-4 border-neo-black bg-white p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        {/* 左側：ロゴエリア */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center border-2 border-neo-black bg-neo-pink text-white transition-transform group-hover:-rotate-6">
            {/* <Zap size={24} fill="currentColor" /> */}
            <Flower size={24} fill="currentColor" />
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
          <div className="items-center border-2 border-neo-black p-1 md:flex">
            <button
              onClick={toggleLanguage}
              className={`px-4 py-1 rounded-full text-xs font-black uppercase transition-colors
            ${currentLocale === "ja" ? "bg-neo-orange text-white" : "text-neo-black hover:bg-neo-gray/10"}`}
            >
              JP
            </button>
            <button
              onClick={toggleLanguage}
              className={`px-4 py-1 rounded-full text-xs font-black uppercase transition-colors
            ${currentLocale === "en" ? "bg-neo-orange text-white" : "text-neo-black hover:bg-neo-gray/10"}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
