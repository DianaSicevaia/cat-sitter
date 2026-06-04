const STORAGE_KEY = "cat_sitter_state";

export const saveState = (state: unknown) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.error("Save state error", e);
    }
};

export const loadState = (): unknown => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);

        if (!data) return undefined;

        return JSON.parse(data);
    } catch (e) {
        console.error("Load state error", e);
        return undefined;
    }
};
