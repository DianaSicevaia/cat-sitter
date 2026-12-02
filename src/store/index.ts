import { configureStore } from "@reduxjs/toolkit";
import currencyReducer from "./slices/currencySlice";
import servicesReducer from "./slices/servicesSlice";
import pricingReducer from "./slices/pricingSlice";
import requestFormReducer from "./slices/requestFormSlice";
import { loadState, saveState } from "../shared/lib/persist";

const persistedState = loadState();

export const store = configureStore({
    reducer: {
        currency: currencyReducer,
        services: servicesReducer,
        pricing: pricingReducer,
        requestForm: requestFormReducer,
    },
    preloadedState: persistedState,
});

store.subscribe(() => {
    saveState({
        currency: store.getState().currency,
        services: store.getState().services,
        pricing: store.getState().pricing,
    });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
