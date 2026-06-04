import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Service {
    id: string;
    name: string;
    price: number;
}

interface ServicesState {
    selected: Service[];
}

const initialState: ServicesState = {
    selected: [],
};

const servicesSlice = createSlice({
    name: "services",
    initialState,
    reducers: {
        toggleService(state, action: PayloadAction<Service>) {
            const exists = state.selected.find((s) => s.id === action.payload.id);
            if (exists) {
                state.selected = state.selected.filter((s) => s.id !== action.payload.id);
            } else {
                state.selected.push(action.payload);
            }
        },
    },
});

export const { toggleService } = servicesSlice.actions;
export default servicesSlice.reducer;
