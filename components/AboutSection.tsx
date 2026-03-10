import Image from "next/image";
import { getTranslations } from "next-intl/server";

// locale を受け取る型定義
interface AboutSectionProps {
  locale: string;
}

export default async function AboutSection({ locale }: AboutSectionProps) {
  // 2. locale を明示的に渡して翻訳関数を生成
  const t = await getTranslations({ locale, namespace: "AboutSection" });

  return (
    // justify-center を追加して、中身を中央に寄せます
    <section
      className="flex w-full justify-center bg-white py-24 px-6"
      id="about"
    >
      <div className="flex max-w-6xl flex-col items-center justify-center gap-16 md:flex-row md:items-start">
        {/* --- 左側：プロフィール写真エリア --- */}
        <div className="relative shrink-0">
          {/* 背後の黄色い円：サイズを少し調整し、はみ出しすぎないように変更 */}
          <div className="absolute -left-8 -top-8 z-0 h-64 w-64 rounded-full bg-neo-yellow md:h-96 md:w-96" />

          <div className="relative z-10">
            <div className="absolute inset-0 translate-x-3 translate-y-3 border-4 border-neo-yellow" />
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 border-4 border-neo-pink" />

            <div className="relative border-4 border-neo-black bg-white p-2">
              <div className="overflow-hidden border-2 border-neo-black">
                <Image
                  src="/AboutPic.png"
                  alt="Minami Morita"
                  width={416}
                  height={416}
                  className="h-80 w-[320px] object-cover grayscale contrast-110 md:h-95 md:w-95"
                />
              </div>
            </div>
          </div>
        </div>

        {/* --- 右側：テキストエリア --- */}
        <div className="z-20 flex flex-col justify-center space-y-8 font-neo text-center md:text-left">
          <div className="space-y-4">
            <h2 className="text-6xl font-black leading-[0.9] text-neo-black uppercase md:text-8xl">
              {t("greeting")}
              <br />
              <span className="text-neo-pink">{t("name")}</span>
            </h2>
            <p className="max-w-md text-lg font-bold leading-relaxed text-neo-black">
              {t("description")}
            </p>
          </div>

          {/* 統計ボックス */}
          <div className="flex justify-center gap-6 md:justify-start">
            <div className="relative flex h-28 w-28 flex-col items-center justify-center border-4 border-neo-black bg-neo-yellow shadow-neo">
              <span className="text-3xl font-black italic">
                {t("stats.pivot_value")}
              </span>
              <span className="text-[10px] font-bold uppercase">
                {t("stats.pivot_label")}
              </span>
            </div>

            <div className="relative flex h-28 w-28 flex-col items-center justify-center border-4 border-neo-black bg-neo-blue shadow-neo">
              <span className="text-3xl font-black italic">
                {t("stats.toeic_value")}
              </span>
              <span className="text-[10px] font-bold uppercase">
                {t("stats.toeic_label")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
