import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { seoPlugin } from "./build/seoPlugin";

export default defineConfig({
    plugins: [react(), seoPlugin()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
