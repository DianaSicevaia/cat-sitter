/**
 * Site languages and URL scheme:
 *   ru (default) — without prefix: /, /about, /pricing
 *   ro, en       — with prefix:    /ro/, /ro/about, /en/pricing ...
 * The language is taken from the URL, so a shared link always opens in the language it was copied in.
 */
export const LANGS = ["ru", "ro", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "ru";

export const isLang = (value: string): value is Lang =>
    (LANGS as readonly string[]).includes(value);

/** "/ro/about" → "ro", "/about" → DEFAULT_LANG */
export const langFromPath = (pathname: string): Lang => {
    const first = pathname.split("/")[1] ?? "";
    return isLang(first) && first !== DEFAULT_LANG ? first : DEFAULT_LANG;
};

/** "/ro/about" → "/about", "/ro/" → "/" */
export const stripLang = (pathname: string): string => {
    const lang = langFromPath(pathname);
    if (lang === DEFAULT_LANG) return pathname || "/";
    return pathname.slice(lang.length + 1) || "/";
};

/** ("/about", "ro") → "/ro/about", ("/", "ro") → "/ro/" */
export const localizePath = (path: string, lang: Lang): string => {
    if (lang === DEFAULT_LANG) return path;
    return path === "/" ? `/${lang}/` : `/${lang}${path}`;
};
