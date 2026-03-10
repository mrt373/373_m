// src/app/page.tsx (※[locale]フォルダの外に置いてください)
import { redirect } from "next/navigation";

export default function RootPage() {
  // アクセスが来たら、即座にデフォルト言語の /ja へ飛ばす
  redirect("/ja");
}
