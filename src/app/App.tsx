import { Route, Routes } from "react-router";
import { Navbar } from "../widgets/Navbar";
import { Home } from "../pages/Home";
import { Pricing } from "../pages/Pricing";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchRates } from "../shared/api/currencyApi";
import { setRates } from "../store/slices/currencySlice";

function App() {
    const dispatch = useDispatch();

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
        <div>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pricing" element={<Pricing />} />
            </Routes>
        </div>
    );
}

export default App;
