import { createSlice } from "@reduxjs/toolkit";

interface RequestFormState {
    open: boolean;
}

const initialState: RequestFormState = { open: false };

const requestFormSlice = createSlice({
    name: "requestForm",
    initialState,
    reducers: {
        openRequestForm(state) {
            state.open = true;
        },
        closeRequestForm(state) {
            state.open = false;
        },
    },
});

export const { openRequestForm, closeRequestForm } = requestFormSlice.actions;
export default requestFormSlice.reducer;
