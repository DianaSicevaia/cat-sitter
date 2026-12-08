import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { LayoutGrid, Phone, Route, Tag, type LucideIcon } from "lucide-react";
import { scrollToSection } from "../../shared/lib/scrollToSection";
import { useBasePath, useLocalize } from "../../shared/hooks/useLang";

type Item =
    | { key: string; label: string; Icon: LucideIcon; section: string }
    | { key: string; label: string; Icon: LucideIcon; path: string };

/** Bottom navigation bar for mobile views */
export const BottomNav = () => {
    const { t } = useTranslation();
    const pathname = useBasePath();
    const localize = useLocalize();

    const items: Item[] = [
        {
            key: "services",
            label: t("landing.nav.services"),
            Icon: LayoutGrid,
            section: "services",
        },
        { key: "how", label: t("landing.nav.how"), Icon: Route, section: "how" },
        { key: "pricing", label: t("pricing"), Icon: Tag, path: "/pricing" },
        { key: "contacts", label: t("landing.nav.contacts"), Icon: Phone, section: "contacts" },
    ];

    const itemClass =
        "flex flex-1 flex-col items-center justify-center gap-1 px-1 text-center text-[11px] font-medium leading-tight transition";

    return (
        <nav
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur min-[960px]:hidden"
        >
            <div className="mx-auto flex h-16 max-w-xl items-stretch">
                {items.map((item) => {
                    const active = "path" in item && pathname === item.path;
                    const { Icon } = item;

                    return (
                        <Link
                            key={item.key}
                            to={
                                "path" in item
                                    ? localize(item.path)
                                    : { pathname: localize("/"), hash: `#${item.section}` }
                            }
                            onClick={() => {
                                if ("section" in item && pathname === "/")
                                    scrollToSection(item.section);
                            }}
                            aria-current={active ? "page" : undefined}
                            className={`${itemClass} ${active ? "text-colorAccent" : "text-stone-600 hover:text-colorAccent"}`}
                        >
                            <Icon className="size-5" strokeWidth={1.75} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};
