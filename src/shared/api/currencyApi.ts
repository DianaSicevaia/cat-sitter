export const fetchRates = async () => {
    const response = await fetch(
        "https://open.er-api.com/v6/latest/MDL", // not using any api keys for the pet project
    );

    if (!response.ok) {
        throw new Error("Failed to fetch rates");
    }

    const data = await response.json();

    if (!data.rates) {
        throw new Error("Rates not found");
    }

    return {
        MDL: 1,
        USD: data.rates.USD,
        EUR: data.rates.EUR,
    };
};
