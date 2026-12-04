import { HeartPulse, House, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CallToAction } from "../../widgets/landing/CallToAction";
import { CatIllustration } from "../../shared/ui/CatIllustration";
import { SectionHeading } from "../../shared/ui/SectionHeading";
import { usePageMeta } from "../../shared/hooks/usePageMeta";

const FACTS = ["team", "city", "home"] as const;

const VALUES = [
    { key: "health", Icon: HeartPulse },
    { key: "safety", Icon: ShieldCheck },
    { key: "comfort", Icon: Sparkles },
    { key: "routine", Icon: House },
] as const;

const cardClass = "rounded-xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)]";

export const About = () => {
    const { t } = useTranslation();
    usePageMeta(t("seo.about.title"), t("seo.about.description"));

    return (
        <main>
            {/* Intro */}
            <section className="px-4 pb-16 pt-12 text-center md:pt-16">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-colorAccent">
                    {t("about.eyebrow")}
                </p>
                <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl md:leading-tight">
                    {t("about.title")}
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-500 md:text-lg">
                    {t("about.lead")}
                </p>

                <dl className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
                    {FACTS.map((key) => (
                        <div key={key} className={cardClass}>
                            <dt className="font-serif text-3xl font-semibold text-colorAccent [font-variant-numeric:lining-nums]">
                                {t(`about.facts.${key}.value`)}
                            </dt>
                            <dd className="mt-2 text-sm text-stone-500">
                                {t(`about.facts.${key}.label`)}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* Why We Started */}
            <section className="bg-white px-4 py-20 md:py-24">
                <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
                    <CatIllustration className="mx-auto w-48 text-[#CD8B67] md:w-full md:max-w-xs" />
                    <div>
                        <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                            {t("about.why.title")}
                        </h2>
                        <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-600">
                            <p>{t("about.why.p1")}</p>
                            <p>{t("about.why.p2")}</p>
                            <p className="font-medium text-ink">{t("about.why.p3")}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="px-4 py-20 md:py-24">
                <div className="mx-auto max-w-6xl">
                    <SectionHeading
                        title={t("about.values.title")}
                        subtitle={t("about.values.subtitle")}
                    />
                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {VALUES.map(({ key, Icon }) => (
                            <article key={key} className={cardClass}>
                                <Icon className="size-7 text-colorAccent" strokeWidth={1.5} />
                                <h3 className="mt-5 text-lg font-semibold text-ink">
                                    {t(`about.values.${key}.title`)}
                                </h3>
                                <p className="mt-4 text-sm leading-relaxed text-stone-500">
                                    {t(`about.values.${key}.text`)}
                                </p>
                            </article>
                        ))}
                    </div>

                    <div className="mx-auto mt-16 flex max-w-2xl flex-col items-center gap-4 rounded-xl border border-colorAccent/30 bg-white/60 p-6 text-center sm:flex-row sm:text-left">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-colorAccent text-white">
                            <MapPin className="size-6" strokeWidth={1.5} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl font-semibold text-ink">
                                {t("about.location.title")}
                            </h3>
                            <p className="mt-1 text-sm text-stone-500">
                                {t("about.location.text")}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <CallToAction />
        </main>
    );
};
