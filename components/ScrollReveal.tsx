// src/components/ScrollReveal.tsx
"use client";
import { motion } from "framer-motion";
import { STAGGER_CONTAINER, FADE_UP_CARD } from "./animations";
import { CSSProperties } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function ScrollRevealContainer({
  children,
  className,
}: ScrollRevealProps) {
  return (
    <motion.div
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.3,
        margin: "0px 0px -100px 0px",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealItem({
  children,
  className,
  style,
}: ScrollRevealProps) {
  return (
    <motion.div variants={FADE_UP_CARD} className={className} style={style}>
      {children}
    </motion.div>
  );
}
