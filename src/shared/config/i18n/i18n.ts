import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ru from "./locales/ru.json";
import ro from "./locales/ro.json";
import { loadLanguage } from "../../lib/localStorage";
import { DEFAULT_LANG, isLang, langFromPath, localizePath, stripLang } from "../languages";

/**
 * The language is determined by the URL (/ro/..., /en/..., without prefix — ru).
 * Exception: if a person has already chosen a language before and opened a link without prefix,
 * we take them to their version — /about → /ro/about.
 */
const resolveInitialLang = () => {
    const { pathname, search, hash } = window.location;
    const urlLang = langFromPath(pathname);
    const saved = loadLanguage();
    const hasPrefix = urlLang !== DEFAULT_LANG;

    if (!hasPrefix && saved && isLang(saved) && saved !== DEFAULT_LANG) {
        const target = localizePath(stripLang(pathname), saved);
        window.history.replaceState(null, "", target + search + hash);
        return saved;
    }
    return urlLang;
};

i18n.use(initReactI18next).init({
    resources: {
        en: { translation: en },
        ru: { translation: ru },
        ro: { translation: ro },
    },
    lng: resolveInitialLang(),
    fallbackLng: DEFAULT_LANG,
    interpolation: { escapeValue: false },
});

// <html lang> should match the content language — this is taken into account by search engines and screen readers
const syncHtmlLang = (lng: string) => document.documentElement.setAttribute("lang", lng);
syncHtmlLang(i18n.language);
i18n.on("languageChanged", syncHtmlLang);

export default i18n;
