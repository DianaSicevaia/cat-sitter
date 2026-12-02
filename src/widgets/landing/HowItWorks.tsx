import { ClipboardList, Handshake, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "../../shared/ui/SectionHeading";

const STEPS = [
    { key: "step1", Icon: ClipboardList },
    { key: "step2", Icon: Handshake },
    { key: "step3", Icon: Heart },
] as const;

export const HowItWorks = () => {
    const { t } = useTranslation();

    return (
        <section id="how" className="scroll-mt-20 bg-white px-4 py-20 md:py-24">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    title={t("landing.how.title")}
                    subtitle={t("landing.how.subtitle")}
                />
                <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
                    {STEPS.map(({ key, Icon }, index) => (
                        <li key={key} className="flex flex-col items-center text-center">
                            <span className="flex size-16 items-center justify-center rounded-full bg-colorAccent font-serif text-xl font-semibold text-white">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <Icon className="mt-6 size-7 text-colorAccent" strokeWidth={1.5} />
                            <h3 className="mt-5 text-lg font-semibold text-ink">
                                {t(`landing.how.${key}.title`)}
                            </h3>
                            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">
                                {t(`landing.how.${key}.text`)}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};
