import { useTranslation } from "react-i18next";
import { formatCurrency } from "../../shared/lib/formatCurrency";
import { convertPrice } from "../../shared/lib/convertPrice";
import { usePricing } from "../../shared/hooks/usePricing";
import { BASE_PRICE } from "../../entities/service/model/services";
import { ReceiptText } from "lucide-react";

export const Summary = () => {
    const { t } = useTranslation();
    const { currency, rate, selectedExtras, days } = usePricing();

    const totalMDLPerDay = BASE_PRICE + selectedExtras.reduce((acc, s) => acc + s.price, 0);
    const totalMDL = totalMDLPerDay * days;
    const total = totalMDL * rate;

    return (
        <div className="border--colorAccent rounded-3xl border-2 bg-white px-4 py-6 shadow-sm sm:px-8 xl:px-16">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="bg--colorAccent flex size-10 items-center justify-center rounded-xl">
                    <ReceiptText className="size-5 text-colorAccent" />
                </div>

                <h2 className="text-xl font-semibold text-stone-900">{t("summary")}</h2>
            </div>

            {/* Divider */}
            <div className="my-5 h-px bg-stone-200" />

            {/* Base package */}
            <div className="flex items-center justify-between gap-3 py-3">
                <span className="text-[17px] text-stone-800">{t("base_package")}</span>

                <span className="shrink-0 whitespace-nowrap font-medium text-stone-900">
                    {formatCurrency(convertPrice(BASE_PRICE, rate), currency.current)}/{t("day")}
                </span>
            </div>

            {/* Extras */}
            {selectedExtras.map((service) => (
                <div
                    key={service.id}
                    className="flex items-center justify-between gap-3 border-t border-stone-100 py-3"
                >
                    <span className="text-[16px] text-stone-700">+ {t(service.name)}</span>

                    <span className="shrink-0 whitespace-nowrap font-medium text-stone-700">
                        +{formatCurrency(convertPrice(service.price, rate), currency.current)}/
                        {t("day")}
                    </span>
                </div>
            ))}

            {/* Divider */}
            <div className="my-2 h-px bg-colorAccent" />

            {/* Price per day */}
            <div className="flex items-center justify-between gap-3 py-3">
                <span className="font-semibold text-stone-900">{t("price_per_day")}</span>

                <span className="font-semibold text-colorAccent">
                    {formatCurrency(convertPrice(totalMDLPerDay, rate), currency.current)}
                </span>
            </div>

            {/* Days */}
            <div className="flex items-center justify-between gap-3 py-3">
                <span className="text-stone-700">{t("number_of_days")}</span>

                <span className="font-semibold text-stone-900">× {days}</span>
            </div>

            {/* Total */}
            <div className="mt-5 flex items-end justify-between gap-3">
                <span className="text-lg font-bold text-stone-900">{t("total")}:</span>

                <span className="text-lg font-bold tracking-tight text-colorAccent">
                    {formatCurrency(total, currency.current)}
                </span>
            </div>
        </div>
    );
};
