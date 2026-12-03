import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { removeService, resetServices } from "../../store/slices/pricingSlice";
import { formatCurrency } from "../../shared/lib/formatCurrency";
import { convertPrice } from "../../shared/lib/convertPrice";
import { usePricing } from "../../shared/hooks/usePricing";
import { BASE_PACKAGE } from "../../entities/service/model/services";
import {
    BrushCleaning,
    Gamepad2,
    GlassWater,
    MonitorPlay,
    RotateCcw,
    Sparkles,
    UtensilsCrossed,
} from "lucide-react";

const icons = [BrushCleaning, UtensilsCrossed, GlassWater, MonitorPlay, Gamepad2];

export const BasePackage = () => {
    const { currency, rate, selectedExtras } = usePricing();
    const { t } = useTranslation();
    const dispatch = useDispatch();

    return (
        <div className="min-w-0 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-semibold text-stone-900">
                        {t("selected_package")}
                    </h2>
                </div>

                <button
                    onClick={() => dispatch(resetServices())}
                    className="flex items-center gap-2 rounded-xl border border-stone-200 px-4 py-2 text-sm text-stone-600 transition hover:bg-stone-50"
                >
                    <RotateCcw className="size-4" />

                    {t("reset")}
                </button>
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-stone-200" />

            {/* Base services */}
            <div className="space-y-4">
                {BASE_PACKAGE.map((item, index) => {
                    const Icon = icons[index % icons.length];

                    return (
                        <div
                            key={item}
                            className="flex items-center justify-between gap-3 border-b border-stone-100 pb-4 last:border-none last:pb-0"
                        >
                            <div className="flex min-w-0 items-center gap-4">
                                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-orange-50">
                                    <Icon className="size-5 text-colorAccent" />
                                </div>

                                <span className="text-[16px] text-stone-800">{t(item)}</span>
                            </div>

                            <span className="shrink-0 text-sm text-stone-400">{t("included")}</span>
                        </div>
                    );
                })}

                {/* Extra services */}
                {selectedExtras.map((service) => (
                    <div
                        key={service.id}
                        className="group flex cursor-pointer items-center justify-between gap-3 rounded-md border border-orange-100 bg-orange-50/50 p-2 transition hover:bg-orange-50"
                        onClick={() => dispatch(removeService(service.id))}
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex size-8 items-center justify-center rounded-md bg-white">
                                <Sparkles className="size-5 text-colorAccent" />
                            </div>

                            <div>
                                <p className="text-[16px] text-stone-800">{t(service.name)}</p>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap">
                            <span className="text-md font-semibold text-colorAccent">
                                +
                                {formatCurrency(
                                    convertPrice(service.price, rate),
                                    currency.current,
                                )}
                            </span>

                            <span className="text-sm text-stone-400">/{t("day")}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
