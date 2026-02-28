import { Mail, Star, Heart, Sparkles } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      className="relative mx-auto max-w-4xl px-6 py-24 font-neo overflow-hidden"
      id="contact"
    >
      {/* --- 背景の装飾アイコン --- */}
      <Star
        className="absolute left-10 top-10 text-neo-pink-muted rotate-12"
        size={48}
      />
      <Heart
        className="absolute bottom-10 left-20 text-neo-pink-muted -rotate-12"
        size={32}
      />
      <Sparkles
        className="absolute bottom-20 right-10 text-neo-blue-muted"
        size={40}
      />

      {/* --- タイトルエリア --- */}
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
        <p className="mt-2 text-2xl font-black uppercase">お問い合わせ</p>
      </div>

      {/* --- メッセージボックス (吹き出し風) --- */}
      <div className="relative z-10 mx-auto mb-10 max-w-2xl border-4 border-neo-black bg-white p-8 shadow-neo-lg">
        <div className="space-y-4">
          <p className="text-2xl font-black leading-tight text-neo-black md:text-3xl">
            I&apos;m currently looking for new opportunities!
            <br />
            Feel free to reach out.
          </p>
          <div className="h-1.5 w-16 bg-neo-pink" />
          <p className="text-lg font-bold text-neo-black">
            現在就職活動中です。 お気軽にご連絡ください！
          </p>
        </div>

        {/* 吹き出しのしっぽ部分 */}
        <div className="absolute -bottom-6 left-10 h-0 w-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-neo-black" />
      </div>

      {/* --- メイン：メールボタン --- */}
      <div className="relative z-10 flex justify-center mb-16">
        <a
          href="mailto:your-email@example.com"
          className="group flex w-full max-w-md items-center justify-center gap-4 border-4 border-neo-black bg-neo-orange py-6 shadow-neo transition-all hover:-translate-x-1 hover:-translate-y-1 active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          <Mail size={40} className="text-white" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-3xl font-black text-white uppercase">
              SAY HELLO!
            </span>
            <span className="text-sm font-bold text-neo-black mt-1">
              メールを送る
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
