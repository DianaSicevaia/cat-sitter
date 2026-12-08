import { Route, Routes, useLocation } from "react-router";
import { Navbar } from "../widgets/Navbar";
import { Home } from "../pages/Home";
import { Pricing } from "../pages/Pricing";
import { About } from "../pages/About";
import { Footer } from "../widgets/Footer";
import { RequestFormModal } from "../widgets/RequestForm";
import { BottomNav } from "../widgets/BottomNav";
import { BackToTop } from "../widgets/BackToTop";
import { useDispatch } from "react-redux";
import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { fetchRates } from "../shared/api/currencyApi";
import { DEFAULT_LANG, LANGS, langFromPath } from "../shared/config/languages";
import { setRates } from "../store/slices/currencySlice";

// "" for ru, "/ro" and "/en" for the other languages
const PREFIXES = LANGS.map((lang) => (lang === DEFAULT_LANG ? "" : `/${lang}`));

function App() {
    const dispatch = useDispatch();
    const { pathname, hash } = useLocation();
    const { i18n } = useTranslation();
    const lang = langFromPath(pathname);

    // the language follows the URL: switching in the menu, back/forward buttons
    useEffect(() => {
        if (i18n.language !== lang) i18n.changeLanguage(lang);
    }, [lang, i18n]);

    // scroll to top when changing pages, but not when changing hash
    useEffect(() => {
        if (!hash) window.scrollTo(0, 0);
    }, [pathname, hash]);

    useEffect(() => {
        const loadRates = async () => {
            try {
                const rates = await fetchRates();
                dispatch(setRates(rates));
            } catch (e) {
                console.error("Failed to load rates", e);
            }
        };

        loadRates();
    });

    return (
        <div className="flex min-h-screen flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] min-[960px]:pb-0">
            <Navbar />
            <div className="flex-1">
                <Routes>
                    {PREFIXES.map((prefix) => (
                        <Fragment key={prefix || "/"}>
                            <Route path={prefix || "/"} element={<Home />} />
                            <Route path={`${prefix}/pricing`} element={<Pricing />} />
                            <Route path={`${prefix}/about`} element={<About />} />
                        </Fragment>
                    ))}
                </Routes>
            </div>
            <Footer />
            <BackToTop />
            <BottomNav />
            <RequestFormModal />
        </div>
    );
}

export default App;
