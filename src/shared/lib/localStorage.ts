const LANG_KEY = "app_language";

export const saveLanguage = (lang: string) => {
    localStorage.setItem(LANG_KEY, lang);
};

export const loadLanguage = (): string | null => {
    return localStorage.getItem(LANG_KEY);
};
