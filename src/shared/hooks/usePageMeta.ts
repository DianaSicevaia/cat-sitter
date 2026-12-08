import { useEffect } from "react";
import { useLocation } from "react-router";
import { langFromPath, stripLang } from "../config/languages";
import { OG_LOCALES, absoluteUrl, alternateLinks } from "../config/seo";

const setMeta = (selector: string, content: string) => {
    document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", content);
};

/**
 * Updates title, description, canonical, hreflang, Open Graph and Twitter tags when navigating within the SPA.
 *
 * The initial (static) tags for each page and language are generated during build by build/seoPlugin.ts —
 * messengers only see those, as they do not execute JS. This hook is for Google (it executes JS)
 * and for the browser tab title when navigating between pages without a reload.
 */
export const usePageMeta = (title: string, description: string) => {
    const { pathname } = useLocation();

    useEffect(() => {
        const lang = langFromPath(pathname);
        const basePath = stripLang(pathname);
        const url = absoluteUrl(basePath, lang);

        document.title = title;
        setMeta('meta[name="description"]', description);
        setMeta('meta[property="og:title"]', title);
        setMeta('meta[property="og:description"]', description);
        setMeta('meta[property="og:url"]', url);
        setMeta('meta[property="og:locale"]', OG_LOCALES[lang]);
        setMeta('meta[name="twitter:title"]', title);
        setMeta('meta[name="twitter:description"]', description);
        document.head.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
        for (const { hreflang, href } of alternateLinks(basePath)) {
            document.head
                .querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`)
                ?.setAttribute("href", href);
        }
    }, [title, description, pathname]);
};
