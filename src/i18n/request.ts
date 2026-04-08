import { getRequestConfig } from "next-intl/server";
import { routing } from "../navigation";

export default getRequestConfig(async ({ locale }) => {
  console.log("🔥 サーバーがロード中の言語:", locale);
  const finalLocale = locale || routing.defaultLocale;

  return {
    locale: finalLocale,
    messages: (await import(`../messages/${finalLocale}.json`)).default,
  };
});
