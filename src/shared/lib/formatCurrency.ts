export const formatCurrency = (value: number, currency: "MDL" | "USD" | "EUR") => {
    const localeMap = {
        MDL: "ro-MD",
        USD: "en-US",
        EUR: "de-DE",
    };

    return new Intl.NumberFormat(localeMap[currency], {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
    }).format(value);
};
