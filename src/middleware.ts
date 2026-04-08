// src/middleware.ts
import createMiddleware from "next-intl/middleware";
import { routing } from "./navigation";

export default createMiddleware(routing);

export const config = {
  // matcher をより広く設定してみる
  matcher: [
    // 1. api, _next, _vercel などの内部パスを除外
    // 2. 拡張子（.jpg, .png, .svg など）を持つすべてのファイルを除外
    "/((?!api|_next|_vercel|.*\\..*).*)",
    // 3. ルート（/）や言語プレフィックス自体は通す
    "/",
    "/(ja|en)/:path*",
  ],
};
