import { useDispatch, useSelector } from "react-redux";
import { setCurrency } from "../../store/slices/currencySlice";
import { useTranslation } from "react-i18next";
import { saveLanguage } from "../../shared/lib/localStorage";
import { Link } from "react-router";
import type { RootState } from "../../store";
import { Banknote, Globe } from "lucide-react";

export const Navbar = () => {
    const dispatch = useDispatch();
    const { i18n, t } = useTranslation();
    const currency = useSelector((state: RootState) => state.currency.current);

    const changeLang = (lng: "en" | "ru" | "ro") => {
        i18n.changeLanguage(lng);
        saveLanguage(lng);
    };

    return (
        <div className="flex items-center justify-end border border-stone-200 px-4 py-2">
            {/* Navigation */}
            <div style={{ display: "flex", gap: 15 }}>
                <Link to="/">{t("home")}</Link>
                <Link to="/pricing">{t("pricing")}</Link>
            </div>

            {/* Divider */}
            <div className="mx-5 h-7 w-px bg-stone-300" />

            <div className="flex">
                <div className="relative flex items-center gap-3 rounded-lg border border-stone-400 px-3 py-2 hover:border-orange-300 hover:bg-orange-50/40">
                    <Banknote className="size-5 text-colorAccent" />
                    <span className="font-semibold">{currency.toUpperCase()}</span>
                    <select
                        className="absolute inset-0 cursor-pointer opacity-0"
                        value={currency}
                        onChange={(e) =>
                            dispatch(setCurrency(e.target.value as "MDL" | "USD" | "EUR"))
                        }
                    >
                        <option value="MDL">MDL</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                    </select>
                </div>

                {/* <div className="flex items-center gap-3
              rounded-lg
              p-px
              border
              border-stone-400
              hover:border-orange-300
              hover:bg-orange-50/40">
          <div
            className="
              flex
              size-5
              items-center
              justify-center
              rounded-xl
              bg--colorAccent
            "
          >
            <Globe className="size-5 text-colorAccent" />
          </div>
          <select className="text-md bg-transparent font-semibold text-stone-900"
            value={i18n.language}
            onChange={(e) => changeLang(e.target.value as "en" | "ru" | "ro")}
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="ro">RO</option>
          </select>
        </div> */}
                <div className="relative flex items-center gap-3 rounded-lg border border-stone-400 px-3 py-2 hover:border-orange-300 hover:bg-orange-50/40">
                    <Globe className="size-5 text-colorAccent" />

                    <span className="font-semibold">{i18n.language.toUpperCase()}</span>

                    <select
                        className="absolute inset-0 cursor-pointer opacity-0"
                        value={i18n.language}
                        onChange={(e) => changeLang(e.target.value as "en" | "ru" | "ro")}
                    >
                        <option value="en">EN</option>
                        <option value="ru">RU</option>
                        <option value="ro">RO</option>
                    </select>
                </div>
            </div>
        </div>
    );
};
