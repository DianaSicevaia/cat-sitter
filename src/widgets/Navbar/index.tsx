import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Banknote, ChevronDown, Globe, Menu, X } from "lucide-react";
import { setCurrency } from "../../store/slices/currencySlice";
import { saveLanguage } from "../../shared/lib/localStorage";
import { Logo } from "../../shared/ui/Logo";
import { scrollToSection } from "../../shared/lib/scrollToSection";
import type { RootState } from "../../store";
import type { LucideIcon } from "lucide-react";
import { LANGS, localizePath, stripLang, type Lang } from "../../shared/config/languages";
import { useLocalize } from "../../shared/hooks/useLang";

type Currency = "MDL" | "USD" | "EUR";

const SECTIONS = ["services", "how", "reviews", "contacts"] as const;

interface PillSelectProps {
    Icon: LucideIcon;
    label: string;
    value: string;
    options: readonly string[];
    onChange: (value: string) => void;
}

const PillSelect = ({ Icon, label, value, options, onChange }: PillSelectProps) => (
    <label className="relative flex h-7 items-center gap-1.5 rounded-md border border-stone-300 px-2 text-xs font-medium text-stone-700 transition hover:border-colorAccent">
        <Icon className="size-3.5 text-colorAccent" />
        <span>{label}</span>
        <ChevronDown className="size-3 text-stone-400" />
        <select
            className="absolute inset-0 cursor-pointer opacity-0"
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            {options.map((option) => (
                <option key={option} value={option}>
                    {option.toUpperCase()}
                </option>
            ))}
        </select>
    </label>
);

export const Navbar = () => {
    const dispatch = useDispatch();
    const { i18n, t } = useTranslation();
    const currency = useSelector((state: RootState) => state.currency.current);
    const [open, setOpen] = useState(false);
    const { pathname, hash } = useLocation();
    const navigate = useNavigate();
    const localize = useLocalize();
    const basePath = stripLang(pathname);

    // switching the language = going to the same page with a different prefix (/about → /ro/about),
    // App will catch the URL change and switch i18n
    const changeLang = (lng: Lang) => {
        saveLanguage(lng);
        navigate({ pathname: localizePath(basePath, lng), hash });
    };

    const linkClass = "text-sm text-ink transition hover:text-colorAccent";

    const links = (
        <>
            {SECTIONS.map((section) => (
                <Link
                    key={section}
                    to={{ pathname: localize("/"), hash: `#${section}` }}
                    className={linkClass}
                    onClick={() => {
                        setOpen(false);
                        if (basePath === "/") scrollToSection(section);
                    }}
                >
                    {t(`landing.nav.${section}`)}
                </Link>
            ))}
            <NavLink
                to={localize("/about")}
                className={({ isActive }) => `${linkClass} ${isActive ? "text-colorAccent" : ""}`}
                onClick={() => setOpen(false)}
            >
                {t("about.nav")}
            </NavLink>
            <NavLink
                to={localize("/pricing")}
                className={({ isActive }) => `${linkClass} ${isActive ? "text-colorAccent" : ""}`}
                onClick={() => setOpen(false)}
            >
                {t("pricing")}
            </NavLink>
        </>
    );

    const selects = (
        <div className="flex gap-2">
            <PillSelect
                Icon={Globe}
                label={i18n.language.toUpperCase()}
                value={i18n.language}
                options={LANGS}
                onChange={(v) => changeLang(v as Lang)}
            />
            <PillSelect
                Icon={Banknote}
                label={currency.toUpperCase()}
                value={currency}
                options={["MDL", "USD", "EUR"]}
                onChange={(v) => dispatch(setCurrency(v as Currency))}
            />
        </div>
    );

    return (
        <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                <Logo />

                <div className="hidden items-center min-[960px]:flex">
                    <nav className="flex items-center gap-7">{links}</nav>
                    <div className="mx-5 h-5 w-px bg-stone-300" />
                    {selects}
                </div>

                <button
                    type="button"
                    className="flex size-9 items-center justify-center rounded-md text-ink min-[960px]:hidden"
                    aria-label="Menu"
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </button>
            </div>

            {open && (
                <div className="border-t border-stone-200 px-4 pb-5 pt-4 min-[960px]:hidden">
                    <nav className="flex flex-col gap-4">{links}</nav>
                    <div className="mt-5">{selects}</div>
                </div>
            )}
        </header>
    );
};
