"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { LETTER_BOUNCE, STAGGER_TEXT_CONTAINER } from "./animations";

export default function Hero() {
  const FirstName = "MINAMI";
  const LastName = "MORITA";
  const { scrollY } = useScroll();

  const xYellow = useTransform(scrollY, [0, 500], [0, -200]);
  const yYellow = useTransform(scrollY, [0, 500], [0, -300]);

  const xPink = useTransform(scrollY, [0, 500], [0, 200]);
  const yPink = useTransform(scrollY, [0, 500], [0, -400]);

  const ySticky = useTransform(scrollY, [0, 800], [0, 800]);

  const opacityFixed = useTransform(scrollY, [800, 1200], [1, 0]);

  return (
    // 親コンテナに relative と overflow-hidden を設定
    <section className="relative h-full w-full  bg-white font-neo　overflow-visible">
      {/* --- 背景の図形レイヤー (z-0) --- */}
      <div className="absolute inset-0 z-0">
        {/* 1. 左の大きな薄い黄色い円 */}
        {/* <div className="absolute -left-10 top-[10%] h-[40vw] w-[40vw] rounded-full bg-neo-yellow-muted md:h-[30vw] md:w-[30vw]" /> */}
        <motion.div
          style={{ x: xYellow, y: yYellow }}
          className="absolute -left-10 top-[10%] h-[40vw] w-[40vw] rounded-full bg-neo-yellow-muted md:h-[30vw] md:w-[30vw]"
        />

        {/* 2. 右上の大きな薄いピンクの円 */}
        <motion.div
          style={{ x: xPink, y: yPink }}
          className="absolute right-[-10%] top-[-20%] h-[50vw] w-[50vw] rounded-full bg-neo-pink/40 md:h-[40vw] md:w-[40vw]"
        />

        {/* 3. 右側のオレンジのグラデーション円 */}
        <motion.div
          style={{ y: ySticky, opacity: opacityFixed }}
          className="absolute right-[15%] top-[15%] h-20 w-20 rounded-full bg-linear-to-br from-neo-yellow to-neo-orange md:h-32 md:w-32"
        />

        {/* 4. 右下の黄色い太枠の円 */}
        <motion.div
          style={{ y: ySticky, opacity: opacityFixed }}
          className="absolute bottom-[20%] right-[5%] h-16 w-16 rounded-full border-4 border-neo-black bg-neo-yellow md:h-24 md:w-24"
        />

        {/* 5. 左の水色のカプセル型 */}
        <motion.div
          style={{
            y: ySticky,
            opacity: opacityFixed,
            rotate: 12, // 📍 rotate も style に入れて Framer Motion に管理させる
          }}
          className="absolute left-[-2%] top-[40%] h-12 w-32 rounded-full border-4 border-neo-black bg-neo-blue-muted md:h-16 md:w-48"
        />

        <div className="absolute inset-0 z-30 pointer-events-none">
          {/* 6. 左下のピンクの三角形 (CSS borderハック) */}
          <motion.div
            className="absolute bottom-[30%] left-[10%]"
            style={{
              y: ySticky,
              opacity: opacityFixed,
              rotate: 12, // 📍 ここにまとめる
              width: 0,
              height: 0,
              borderLeft: "40px solid transparent",
              borderRight: "40px solid transparent",
              borderBottom: "60px solid var(--neo-pink)",
              filter: "drop-shadow(4px 4px 0px rgba(0,0,0,0.2))",
            }}
          />
        </div>
      </div>

      {/* --- メインコンテンツ (z-10) --- */}
      <motion.div
        className="relative z-10 flex h-screen flex-col items-center justify-center py-20"
        variants={STAGGER_TEXT_CONTAINER}
        initial="hidden"
        animate="visible"
      >
        {/* CREATIVE DEVELOPER タグ */}
        <motion.div
          className="relative mb-6"
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: -1 }}
          transition={{ type: "spring", delay: 1 }}
        >
          <div className="absolute inset-0 translate-x-1 translate-y-1 bg-black" />
          <div className="relative border-2 border-black bg-neo-pink px-6 py-1 -rotate-1">
            <div className="text-sm font-bold tracking-widest text-white uppercase">
              I&apos;m engineer
            </div>
          </div>
        </motion.div>

        {/* 名前セクション */}
        <div className="flex flex-col items-center leading-[0.85] tracking-tighter text-center">
          <h1 className=" font-black text-neo-black">
            {FirstName.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={LETTER_BOUNCE}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </h1>
          <h1
            className="relative  font-black text-neo-orange "
            style={{ textShadow: "8px 8px 0px var(--neo-pink-muted)" }}
          >
            {LastName.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={LETTER_BOUNCE}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </h1>
        </div>
      </motion.div>
    </section>
  );
}
