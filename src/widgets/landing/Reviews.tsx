import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionHeading } from "../../shared/ui/SectionHeading";

const REVIEWS = [
    { key: "r1", avatar: "bg-colorAccent" },
    { key: "r2", avatar: "bg-slate-300" },
    { key: "r3", avatar: "bg-colorAccent" },
] as const;

const initials = (name: string) =>
    name
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

export const Reviews = () => {
    const { t } = useTranslation();

    return (
        <section id="reviews" className="scroll-mt-20 px-4 py-20 md:py-24">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    title={t("landing.reviews.title")}
                    subtitle={t("landing.reviews.subtitle")}
                />
                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {REVIEWS.map(({ key, avatar }) => {
                        const name = t(`landing.reviews.${key}.name`);

                        return (
                            <figure
                                key={key}
                                className="flex flex-col rounded-xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                            >
                                <div className="flex gap-1" aria-label="5/5">
                                    {Array.from({ length: 5 }, (_, i) => (
                                        <Star
                                            key={i}
                                            className="size-4 fill-colorAccent text-colorAccent"
                                            strokeWidth={1.5}
                                        />
                                    ))}
                                </div>
                                <blockquote className="mt-4 flex-1 text-sm italic leading-relaxed text-stone-700">
                                    «{t(`landing.reviews.${key}.text`)}»
                                </blockquote>
                                <figcaption className="mt-6 flex items-center gap-3">
                                    <span
                                        className={`flex size-9 items-center justify-center rounded-full text-xs font-semibold text-white ${avatar}`}
                                    >
                                        {initials(name)}
                                    </span>
                                    <span className="text-sm font-semibold text-ink">{name}</span>
                                </figcaption>
                            </figure>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
