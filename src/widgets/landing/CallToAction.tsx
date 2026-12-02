import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { openRequestForm } from "../../store/slices/requestFormSlice";
import { CONTACTS } from "../../shared/config/contacts";

const FEATURES = [
    { key: "verified", Icon: ShieldCheck },
    { key: "available", Icon: Clock },
    { key: "city", Icon: MapPin },
] as const;

export const CallToAction = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();

    return (
        <section
            id="contacts"
            className="scroll-mt-20 bg-colorAccent px-4 py-20 text-center text-white"
        >
            <div className="mx-auto max-w-3xl">
                <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl md:leading-tight">
                    {t("landing.cta.title")}
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/90">
                    {t("landing.cta.subtitle")}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => dispatch(openRequestForm())}
                        className="inline-flex h-12 w-56 items-center justify-center rounded-full bg-white text-sm font-semibold text-colorAccent transition hover:bg-cream"
                    >
                        {t("landing.cta.request")}
                    </button>
                    <a
                        href={`tel:${CONTACTS.phoneHref}`}
                        className="inline-flex h-12 w-56 items-center justify-center rounded-full border-2 border-white text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                        {t("landing.cta.call")}
                    </a>
                </div>
                <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-white/90">
                    {FEATURES.map(({ key, Icon }) => (
                        <li key={key} className="flex items-center gap-2">
                            <Icon className="size-4" strokeWidth={1.5} />
                            {t(`landing.cta.${key}`)}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
