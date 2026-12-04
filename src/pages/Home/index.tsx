import { useEffect } from "react";
import { useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { scrollToSection } from "../../shared/lib/scrollToSection";
import { usePageMeta } from "../../shared/hooks/usePageMeta";
import { Hero } from "../../widgets/landing/Hero";
import { Services } from "../../widgets/landing/Services";
import { HowItWorks } from "../../widgets/landing/HowItWorks";
import { Reviews } from "../../widgets/landing/Reviews";
import { CallToAction } from "../../widgets/landing/CallToAction";

export const Home = () => {
    const { hash } = useLocation();
    const { t } = useTranslation();
    usePageMeta(t("seo.home.title"), t("seo.home.description"));

    // react-router doesn't scroll to hash when changing pages, so we need to do it manually
    useEffect(() => {
        if (!hash) return;
        scrollToSection(hash.slice(1));
    }, [hash]);

    return (
        <main>
            <Hero />
            <Services />
            <HowItWorks />
            <Reviews />
            <CallToAction />
        </main>
    );
};
