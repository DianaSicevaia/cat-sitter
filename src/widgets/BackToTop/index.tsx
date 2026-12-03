import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

const SHOW_AFTER = 600;

export const BackToTop = () => {
    const { t } = useTranslation();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t("back_to_top")}
            tabIndex={visible ? 0 : -1}
            className={`fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-40 flex size-12 items-center justify-center rounded-full bg-colorAccent text-white shadow-lg transition duration-300 hover:bg-[#c47f5b] focus:outline-none focus-visible:ring-2 focus-visible:ring-colorAccent/50 focus-visible:ring-offset-2 min-[960px]:bottom-6 min-[960px]:right-6 ${
                visible
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-4 opacity-0"
            }`}
        >
            <ArrowUp className="size-5" />
        </button>
    );
};
