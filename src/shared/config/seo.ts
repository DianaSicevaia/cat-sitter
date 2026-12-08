import { SITE_URL } from "./site";
import { DEFAULT_LANG, LANGS, localizePath, type Lang } from "./languages";

/** Pages that are indexed and get their own HTML with localized meta tags during build. */
export const SEO_PAGES = [
    { key: "home", path: "/" },
    { key: "about", path: "/about" },
    { key: "pricing", path: "/pricing" },
] as const;
export type SeoPageKey = (typeof SEO_PAGES)[number]["key"];

export const OG_LOCALES: Record<Lang, string> = { ru: "ru_RU", ro: "ro_RO", en: "en_US" };

export const absoluteUrl = (path: string, lang: Lang) => `${SITE_URL}${localizePath(path, lang)}`;

/** hreflang links: tells Google which URL corresponds to the same page in other languages. */
export const alternateLinks = (path: string) => [
    ...LANGS.map((lang) => ({ hreflang: lang as string, href: absoluteUrl(path, lang) })),
    { hreflang: "x-default", href: absoluteUrl(path, DEFAULT_LANG) },
];

/** Preview image for messengers (1200×630, files in public/). The text is drawn in pixels, so each language has its own. */
export const OG_IMAGES: Record<Lang, string> = {
    ru: "/og-image.png",
    ro: "/og-image-ro.png",
    en: "/og-image-en.png",
};
