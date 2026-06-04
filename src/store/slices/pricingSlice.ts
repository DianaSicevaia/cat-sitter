import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ExtraService {
    id: string;
    name: string;
    price: number;
}

interface PricingState {
    selectedExtras: ExtraService[];
    days: number;
    startDate: string | null;
    endDate: string | null;
}

const initialState: PricingState = {
    selectedExtras: [],
    days: 1,
    startDate: null,
    endDate: null,
};

const pricingSlice = createSlice({
    name: "pricing",
    initialState,
    reducers: {
        addService(state, action: PayloadAction<ExtraService>) {
            state.selectedExtras.push(action.payload);
        },

        removeService(state, action: PayloadAction<string>) {
            state.selectedExtras = state.selectedExtras.filter((s) => s.id !== action.payload);
        },

        resetServices(state) {
            state.selectedExtras = [];
        },

        setDays(state, action: PayloadAction<number>) {
            state.days = action.payload;
        },

        setStartDate(state, action: PayloadAction<string | null>) {
            state.startDate = action.payload;
        },

        setEndDate(state, action: PayloadAction<string | null>) {
            state.endDate = action.payload;
        },
    },
});

export const { addService, removeService, resetServices, setDays, setStartDate, setEndDate } =
    pricingSlice.actions;

export default pricingSlice.reducer;
