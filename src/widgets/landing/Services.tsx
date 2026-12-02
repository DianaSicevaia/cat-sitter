import { Camera, Gamepad2, HeartPulse, Utensils } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "../../shared/ui/SectionHeading";

const SERVICES = [
    { key: "feeding", Icon: Utensils },
    { key: "games", Icon: Gamepad2 },
    { key: "reports", Icon: Camera },
    { key: "vet", Icon: HeartPulse },
] as const;

export const Services = () => {
    const { t } = useTranslation();

    return (
        <section id="services" className="scroll-mt-20 px-4 pb-20 pt-4">
            <div className="mx-auto max-w-6xl">
                <SectionHeading title={t("landing.services.title")} />
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {SERVICES.map(({ key, Icon }) => (
                        <article
                            key={key}
                            className="rounded-xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                        >
                            <Icon className="size-7 text-colorAccent" strokeWidth={1.5} />
                            <h3 className="mt-5 text-lg font-semibold text-ink">
                                {t(`landing.services.${key}.title`)}
                            </h3>
                            <p className="mt-4 text-sm leading-relaxed text-stone-500">
                                {t(`landing.services.${key}.text`)}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
