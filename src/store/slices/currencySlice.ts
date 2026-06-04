import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Currency = "MDL" | "USD" | "EUR";

interface CurrencyState {
    current: Currency;
    rates: Record<Currency, number>;
    loading: boolean;
}

const initialState: CurrencyState = {
    current: "MDL",
    rates: {
        MDL: 1,
        USD: 0.056, //initial fallback values
        EUR: 0.052,
    },
    loading: true,
};

const currencySlice = createSlice({
    name: "currency",
    initialState,
    reducers: {
        setCurrency(state, action: PayloadAction<Currency>) {
            state.current = action.payload;
        },
        setRates(state, action: PayloadAction<Record<Currency, number>>) {
            state.rates = action.payload;
        },
    },
});

export const { setCurrency, setRates } = currencySlice.actions;
export default currencySlice.reducer;
