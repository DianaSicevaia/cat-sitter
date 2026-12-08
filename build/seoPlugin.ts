/**
 * Localized SEO without SSR.
 *
 * Messengers (Telegram, Viber, WhatsApp, Facebook) do not execute JS, they only read the static <head>.
 * Therefore, during build, we generate separate HTML for each page × language:
 *   dist/index.html, dist/about.html, dist/pricing.html            — ru
 *   dist/ro/index.html, dist/ro/about.html, dist/ro/pricing.html   — ro
 *   dist/en/...                                                    — en
 * Cloudflare Pages serves /ro/about from ro/about.html automatically.
 * Also generates sitemap.xml (with hreflang) and robots.txt from SITE_URL.
 *
 * index.html contains a placeholder <!--seo-head-->, which is replaced with tags here.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import ru from "../src/shared/config/i18n/locales/ru.json";
import ro from "../src/shared/config/i18n/locales/ro.json";
import en from "../src/shared/config/i18n/locales/en.json";
import { SITE_URL } from "../src/shared/config/site";
import { LANGS, langFromPath, stripLang, type Lang } from "../src/shared/config/languages";
import {
    OG_IMAGES,
    OG_LOCALES,
    SEO_PAGES,
    absoluteUrl,
    alternateLinks,
    type SeoPageKey,
} from "../src/shared/config/seo";

const PLACEHOLDER = "<!--seo-head-->";
const LOCALES = { ru, ro, en } satisfies Record<Lang, unknown>;

const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const renderHead = (lang: Lang, page: (typeof SEO_PAGES)[number]) => {
    const t = LOCALES[lang];
    const { title, description } = t.seo[page.key as SeoPageKey];
    const brand = t.landing.brand;
    const url = absoluteUrl(page.path, lang);
    const image = `${SITE_URL}${OG_IMAGES[lang]}`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: brand,
        alternateName: ["КотоСпутник", "CatSputnik", "KotoSputnik"].filter((n) => n !== brand),
        description: t.seo.home.description,
        url: absoluteUrl("/", lang),
        image,
        logo: `${SITE_URL}/apple-touch-icon.png`,
        telephone: "+37369211177",
        currenciesAccepted: "MDL",
        address: { "@type": "PostalAddress", addressLocality: "Chișinău", addressCountry: "MD" },
        areaServed: { "@type": "City", name: "Chișinău" },
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
        },
        knowsLanguage: [...LANGS],
    };

    return [
        `<title>${esc(title)}</title>`,
        `<meta name="description" content="${esc(description)}" />`,
        `<link rel="canonical" href="${url}" />`,
        ...alternateLinks(page.path).map(
            (l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${l.href}" />`,
        ),
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${esc(brand)}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(description)}" />`,
        `<meta property="og:image" content="${image}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${esc(title)}" />`,
        `<meta property="og:locale" content="${OG_LOCALES[lang]}" />`,
        ...LANGS.filter((l) => l !== lang).map(
            (l) => `<meta property="og:locale:alternate" content="${OG_LOCALES[l]}" />`,
        ),
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${esc(title)}" />`,
        `<meta name="twitter:description" content="${esc(description)}" />`,
        `<meta name="twitter:image" content="${image}" />`,
        `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    ].join("\n        ");
};

const renderHtml = (template: string, lang: Lang, page: (typeof SEO_PAGES)[number]) =>
    template
        .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
        .replace(PLACEHOLDER, renderHead(lang, page));

/** "/" → "index.html" | "ro/index.html"; "/about" → "about.html" | "ro/about.html" */
const outputFile = (lang: Lang, pagePath: string) => {
    const prefix = absoluteUrl("/", lang).slice(SITE_URL.length + 1); // "" | "ro/"
    return prefix + (pagePath === "/" ? "index.html" : `${pagePath.slice(1)}.html`);
};

const renderSitemap = () => {
    const urls = SEO_PAGES.flatMap((page) =>
        LANGS.map((lang) => {
            const links = alternateLinks(page.path)
                .map(
                    (l) =>
                        `        <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${l.href}" />`,
                )
                .join("\n");
            return `    <url>
        <loc>${absoluteUrl(page.path, lang)}</loc>
${links}
        <changefreq>monthly</changefreq>
        <priority>${page.path === "/" ? "1.0" : "0.8"}</priority>
    </url>`;
        }),
    );
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
};

const renderRobots = () => `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

export const seoPlugin = (): Plugin => {
    let outDir = "dist";

    return {
        name: "localized-seo",
        configResolved(config) {
            outDir = path.resolve(config.root, config.build.outDir);
        },
        // dev: substitute tags for the requested URL on the fly
        transformIndexHtml(html, ctx) {
            if (!ctx.server) return html; // in build, the placeholder is replaced in writeBundle
            const url = (ctx.originalUrl ?? ctx.path).split(/[?#]/)[0];
            const lang = langFromPath(url);
            const page = SEO_PAGES.find((p) => p.path === stripLang(url)) ?? SEO_PAGES[0];
            return renderHtml(html, lang, page);
        },
        writeBundle() {
            const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
            for (const lang of LANGS) {
                for (const page of SEO_PAGES) {
                    const file = path.join(outDir, outputFile(lang, page.path));
                    fs.mkdirSync(path.dirname(file), { recursive: true });
                    fs.writeFileSync(file, renderHtml(template, lang, page));
                }
            }
            fs.writeFileSync(path.join(outDir, "sitemap.xml"), renderSitemap());
            fs.writeFileSync(path.join(outDir, "robots.txt"), renderRobots());
        },
    };
};
