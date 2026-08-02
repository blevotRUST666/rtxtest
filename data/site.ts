export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://nvidia-rtx-concept.karats-coeval0i9o930.chatgpt.site";

export function localeAlternates(path: string) {
  return {
    canonical: path,
    languages: {
      "en-US": path,
      "ru-RU": path,
      "x-default": path,
    },
  };
}
