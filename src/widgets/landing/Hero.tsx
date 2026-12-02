import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { openRequestForm } from "../../store/slices/requestFormSlice";
import { CatIllustration } from "../../shared/ui/CatIllustration";

export const Hero = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();

    return (
        <section className="px-4 pb-12 pt-10 text-center md:pt-14">
            <h1 className="mx-auto max-w-3xl font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl md:leading-tight">
                {t("landing.hero.title_1")}
                <br />
                {t("landing.hero.title_2")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-500 md:text-lg">
                {t("landing.hero.subtitle")}
            </p>
            <button
                type="button"
                onClick={() => dispatch(openRequestForm())}
                className="mt-6 inline-flex h-12 items-center rounded-full bg-colorAccent px-10 text-sm font-semibold text-white shadow-sm transition hover:bg-[#c47f5b]"
            >
                {t("landing.hero.cta")}
            </button>
            <CatIllustration className="mx-auto mt-10 w-60 text-[#CD8B67] md:w-72" />
        </section>
    );
};
