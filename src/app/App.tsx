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
import { useEffect } from "react";
import { fetchRates } from "../shared/api/currencyApi";
import { setRates } from "../store/slices/currencySlice";

function App() {
    const dispatch = useDispatch();
    const { pathname, hash } = useLocation();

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
                    <Route path="/" element={<Home />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/about" element={<About />} />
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
