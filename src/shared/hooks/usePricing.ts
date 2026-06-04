import { useSelector } from "react-redux";
import type { RootState } from "../../store";

export const usePricing = () => {
    const currency = useSelector((state: RootState) => state.currency);

    const pricing = useSelector((state: RootState) => state.pricing);

    const rate = currency.rates[currency.current];

    return {
        currency,
        rate,
        ...pricing,
    };
};
