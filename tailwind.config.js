/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                colorAccent: "#D4916E",
                cream: "#F3EBE2",
                ink: "#1C1B1A",
            },
            fontFamily: {
                sans: ['"Inter Variable"', "sans-serif"],
                serif: ['"Playfair Display"', "serif"],
            },
        },
    },
    plugins: [],
};
