import { useEffect } from "react";
import { useLocation } from "react-router";
import { SITE_URL } from "../config/site";

const setMeta = (selector: string, content: string) => {
    document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", content);
};

/**
 * React hook to set page meta tags (title, description, Open Graph, Twitter, canonical) for SEO and social media previews.
 * @param title - The title of the page.
 * @param description - The description of the page.
 *
 * Usage:
 *   usePageMeta("Page Title", "Page description for SEO and social media.");
 *
 * Note:
 * - This hook updates the document's title and meta tags when the component mounts or when the title/description changes.
 * - It also updates the canonical link to match the current pathname.
 * - The SITE_URL constant should be set to the public URL of the site (e.g., "https://example.com").
 *
 * SEO and social media platforms use these meta tags to generate previews and improve search engine rankings.
 * Google executes JavaScript and will see these values; messengers take static tags from index.html.
 */
export const usePageMeta = (title: string, description: string) => {
    const { pathname } = useLocation();

    useEffect(() => {
        const url = `${SITE_URL}${pathname}`;

        document.title = title;
        setMeta('meta[name="description"]', description);
        setMeta('meta[property="og:title"]', title);
        setMeta('meta[property="og:description"]', description);
        setMeta('meta[property="og:url"]', url);
        setMeta('meta[name="twitter:title"]', title);
        setMeta('meta[name="twitter:description"]', description);
        document.head.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    }, [title, description, pathname]);
};
