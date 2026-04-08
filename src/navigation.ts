// src/navigation.ts
import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

// 1. ルーティング設定の定義
export const routing = defineRouting({
  locales: ["en", "ja"], // サポートする言語
  defaultLocale: "ja", // デフォルトの言語
  localePrefix: "always",
});

// 2. 新しい API である createNavigation を使用
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
