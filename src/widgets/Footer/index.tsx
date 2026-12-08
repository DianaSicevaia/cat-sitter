import { Phone, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { CONTACTS } from "../../shared/config/contacts";
import { Logo } from "../../shared/ui/Logo";
import { useLocalize } from "../../shared/hooks/useLang";

const InstagramIcon = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
    >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
);

const SERVICE_KEYS = ["feeding", "games", "reports", "vet"] as const;
const COMPANY_LINKS = [
    { key: "about", to: "/about" },
    { key: "sitters", to: "#" },
] as const;

const socialClass =
    "flex size-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-colorAccent hover:text-colorAccent";
const linkClass = "text-sm text-white/60 transition hover:text-white";
const headingClass = "text-sm font-semibold text-white";

export const Footer = () => {
    const { t } = useTranslation();
    const localize = useLocalize();

    return (
        <footer className="bg-ink px-4 pb-8 pt-14 text-white">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1fr_auto] lg:gap-16">
                    <div>
                        <Logo withIcon={false} className="text-2xl" />
                        <p className="mt-3 max-w-[200px] text-sm leading-relaxed text-white/60">
                            {t("landing.footer.tagline")}
                        </p>
                        <div className="mt-5 flex gap-3">
                            <a href="#" aria-label="Instagram" className={socialClass}>
                                <InstagramIcon />
                            </a>
                            <a href="#" aria-label="Telegram" className={socialClass}>
                                <Send className="size-4" strokeWidth={1.5} />
                            </a>
                            <a
                                href={`tel:${CONTACTS.phoneHref}`}
                                aria-label={t("landing.cta.call")}
                                className={socialClass}
                            >
                                <Phone className="size-4" strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>

                    <nav>
                        <h3 className={headingClass}>{t("landing.footer.services")}</h3>
                        <ul className="mt-4 space-y-3">
                            {SERVICE_KEYS.map((key) => (
                                <li key={key}>
                                    <Link
                                        to={{ pathname: localize("/"), hash: "#services" }}
                                        className={linkClass}
                                    >
                                        {t(`landing.services.${key}.title`)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav>
                        <h3 className={headingClass}>{t("landing.footer.company")}</h3>
                        <ul className="mt-4 space-y-3">
                            {COMPANY_LINKS.map(({ key, to }) => (
                                <li key={key}>
                                    <Link to={localize(to)} className={linkClass}>
                                        {t(`landing.footer.${key}`)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h3 className={headingClass}>{t("landing.footer.contacts")}</h3>
                        <ul className="mt-4 space-y-3">
                            <li>
                                <a href={`tel:${CONTACTS.phoneHref}`} className={linkClass}>
                                    {CONTACTS.phone}
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${CONTACTS.email}`} className={linkClass}>
                                    {CONTACTS.email}
                                </a>
                            </li>
                            <li className="text-sm text-white/60">{t("landing.footer.city")}</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {t("landing.brand")}.{" "}
                        {t("landing.footer.rights")}
                    </p>
                    <div className="flex gap-2">
                        <a href="#" className="transition hover:text-white">
                            {t("landing.footer.privacy")}
                        </a>
                        <span>·</span>
                        <a href="#" className="transition hover:text-white">
                            {t("landing.footer.terms")}
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
