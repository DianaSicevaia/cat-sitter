import { Provider } from "react-redux";
import { store } from "./store";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./app/App";
import { BrowserRouter } from "react-router";
import "./shared/config/i18n/i18n";
import "./index.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Provider store={store}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </Provider>
    </StrictMode>,
);
