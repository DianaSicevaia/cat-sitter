import { useLocation } from "react-router";
import { langFromPath, localizePath, stripLang } from "../config/languages";

/** Current language from URL */
export const useLang = () => langFromPath(useLocation().pathname);

/** Path without language prefix: "/ro/about" → "/about". Convenient for comparing with "/" or "/pricing". */
export const useBasePath = () => stripLang(useLocation().pathname);

/** Returns a function that adds the current language prefix to the path: "/about" → "/ro/about" */
export const useLocalize = () => {
    const lang = useLang();
    return (path: string) => (path.startsWith("#") ? path : localizePath(path, lang));
};
