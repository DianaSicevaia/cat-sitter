import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store";
import { convertPrice } from "../../shared/lib/convertPrice";
import { addService } from "../../store/slices/pricingSlice";
import { formatCurrency } from "../../shared/lib/formatCurrency";
import { EXTRA_SERVICES } from "../../entities/service/model/services";
import { HeartPlus, Plus } from "lucide-react";

export const ExtraServices = () => {
    const { t } = useTranslation();
    const { selectedExtras } = useSelector((state: RootState) => state.pricing);
    const dispatch = useDispatch();
    const currency = useSelector((state: RootState) => state.currency);
    const rate = currency.rates[currency.current];

    const availableServices = EXTRA_SERVICES.filter(
        (s) => !selectedExtras.some((sel) => sel.id === s.id),
    );

    return (
        <div className="min-w-0 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-md bg-stone-100">
                    <Plus className="size-5 text-stone-400" />
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-stone-900">{t("extra_services")}</h2>
                </div>
            </div>

            {/* Divider */}
            <div className="my-5 h-px bg-stone-200" />

            {/* Services */}
            <div className="space-y-3">
                {availableServices.map((service) => {
                    return (
                        <button
                            key={service.id}
                            onClick={() => dispatch(addService(service))}
                            className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-stone-200 px-4 py-3 text-left transition hover:border-orange-200 hover:bg-orange-50/40"
                        >
                            <div className="flex min-w-0 items-center gap-4">
                                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-stone-100 transition group-hover:bg-white">
                                    <HeartPlus className="size-5 text-stone-500" />
                                </div>

                                <span className="text-[16px] text-stone-800">
                                    {t(service.name)}
                                </span>
                            </div>

                            <span className="shrink-0 whitespace-nowrap text-[16px] text-stone-500">
                                +
                                {formatCurrency(
                                    convertPrice(service.price, rate),
                                    currency.current,
                                )}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
