"use client";
import { Mail, Star, Heart, Sparkles } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ContactSection() {
  const t = useTranslations("ContactSection");
  const [copied, setCopied] = useState(false);
  const email = "373wml@gmail.com";

  const handleMailClick = async () => {
    try {
      // クリップボードにコピー
      await navigator.clipboard.writeText(email);
      setCopied(true);

      // 2秒後に「COPIED!」から元のテキストに戻す
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
      alert("コピーに失敗しました。直接入力をお願いします: " + email);
    }
  };

  return (
    <section
      className="relative mx-auto max-w-4xl px-6 py-24 font-neo overflow-hidden"
      id="contact"
    >
      <Star
        className="absolute left-10 top-10 text-neo-pink-muted rotate-12"
        size={200}
      />
      <Heart
        className="absolute bottom-10 left-20 text-neo-pink-muted -rotate-12"
        size={130}
      />
      <Sparkles
        className="absolute bottom-20 right-10 text-neo-blue-muted"
        size={150}
      />

      <div className="relative z-10 mb-12 text-center">
        <h2 className="text-7xl font-black leading-none tracking-tighter text-neo-black md:text-8xl uppercase">
          GET IN <br />
          <span
            className="text-neo-orange"
            style={{ textShadow: "6px 6px 0px var(--neo-black)" }}
          >
            TOUCH!
          </span>
        </h2>
        <p className="mt-2 text-2xl font-black uppercase">{t("title_sub")}</p>
      </div>

      <div className="relative z-10 mx-auto mb-10 max-w-2xl border-4 border-neo-black bg-white p-8 shadow-neo-lg">
        <div className="space-y-4">
          <p className="text-2xl font-black leading-tight text-neo-black md:text-3xl">
            {t("message_top")}
          </p>
          <div className="h-1.5 w-16 bg-neo-pink" />
          <p className="text-lg font-bold text-neo-black">{t("message_sub")}</p>
        </div>

        {/* 吹き出しのしっぽ部分 */}
        <div className="absolute -bottom-6 left-10 h-0 w-0 border-l-15 border-r-15 border-t-24 border-l-transparent border-r-transparent border-t-neo-black" />
      </div>

      {/* --- メイン：メールボタン --- */}
      <div className="relative z-10 flex justify-center mb-16">
        <button
          onClick={handleMailClick}
          // copied が true の時は bg-neo-blue に、false の時は bg-neo-orange に切り替え
          className={`group flex w-full max-w-md items-center justify-center gap-4 border-4 border-neo-black py-6 shadow-neo transition-all 
      ${copied ? "bg-neo-blue" : "bg-neo-orange"} 
      hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer`}
        >
          <Mail size={40} className="text-white" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-3xl font-black text-white uppercase">
              {copied ? t("button_copied") : t("button_default")}
            </span>
            {/* 補足テキストを入れるとより親切です */}
            <span className="text-xs font-bold text-neo-black mt-1">
              {copied ? t("hint_copied") : t("hint_default")}
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}
