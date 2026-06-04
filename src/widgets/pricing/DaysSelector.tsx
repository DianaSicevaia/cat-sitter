import type { DateRange } from "react-day-picker";
import { useDispatch } from "react-redux";
import { Calendar } from "@/components/ui/calendar";
import { setDays, setStartDate, setEndDate } from "../../store/slices/pricingSlice";
import { usePricing } from "../../shared/hooks/usePricing";
import { useTranslation } from "react-i18next";

export const DaysSelector = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const { startDate, endDate, days } = usePricing();

    const selected: DateRange = {
        from: startDate ? new Date(startDate) : undefined,
        to: endDate ? new Date(endDate) : undefined,
    };

    const handleSelect = (range: DateRange | undefined) => {
        const from = range?.from ?? null;
        const to = range?.to ?? null;

        dispatch(setStartDate(from ? from.toISOString() : null));
        dispatch(setEndDate(to ? to.toISOString() : null));

        if (from && to) {
            const diff = Math.round((to.getTime() - from.getTime()) / 86400000) + 1;
            dispatch(setDays(diff));
        } else {
            dispatch(setDays(1));
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="w-full rounded-2xl border bg-white shadow-md">
                <Calendar
                    mode="range"
                    selected={selected}
                    onSelect={handleSelect}
                    disabled={{ before: new Date() }}
                    numberOfMonths={1}
                />
            </div>

            <div className="w-full rounded-2xl border bg-white p-5 shadow-md">
                <div className="space-y-3">
                    <p className="text-sm font-medium">{t("number_of_days")}</p>

                    <input
                        type="text"
                        value={days}
                        className="w-full rounded-xl border border-stone-300 px-4 py-2 outline-none"
                    />

                    {selected.from && selected.to && (
                        <p className="text-sm text-stone-500">
                            {t("days_range")}: {selected.from.toLocaleDateString("ru-RU")} —{" "}
                            {selected.to.toLocaleDateString("ru-RU")}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};
