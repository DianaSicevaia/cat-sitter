import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { enUS, ro, ru } from "date-fns/locale";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
    const { i18n } = useTranslation();

    const localeMap = {
        ru,
        en: enUS,
        ro,
    };

    const currentLocale = localeMap[i18n.language as keyof typeof localeMap] ?? enUS;
    return (
        <DayPicker
            locale={currentLocale}
            formatters={{
                formatCaption: (date, options) => {
                    const formatted = format(date, "LLLL yyyy", options);

                    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
                },
            }}
            showOutsideDays={showOutsideDays}
            navLayout="around"
            className={cn("rounded-xl bg-white p-3", className)}
            classNames={{
                months: "flex flex-col sm:flex-row gap-2",
                month: "grid grid-cols-[2rem_1fr_2rem] items-center gap-x-1 gap-y-3",
                month_caption: "flex items-center justify-center",
                caption_label: "text-sm font-medium",
                nav: "flex items-center gap-1",
                button_previous: cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "opacity-60 hover:opacity-100",
                ),
                button_next: cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "opacity-60 hover:opacity-100",
                ),
                month_grid: "col-span-3 w-full border-collapse",
                weekdays: "flex",
                weekday: "text-stone-400 rounded-md w-9 font-normal text-[0.8rem] text-center",
                weeks: "mt-2",
                week: "flex w-full mt-2",
                day: cn(
                    "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
                    "[&:has([aria-selected])]:bg-colorAccent/20",
                    "[&:has([aria-selected].outside)]:bg-colorAccent/10",
                    "[&:has([aria-selected].range_end)]:rounded-r-md",
                    "first:[&:has([aria-selected])]:rounded-l-md",
                    "last:[&:has([aria-selected])]:rounded-r-md",
                ),
                day_button: cn(
                    buttonVariants({ variant: "ghost" }),
                    "size-9 p-0 font-normal aria-selected:opacity-100",
                ),
                range_start: "range_start",
                range_end: "range_end",
                selected:
                    "bg-colorAccent text-white hover:bg-colorAccent hover:text-white focus:bg-colorAccent focus:text-white rounded-md",
                today: "bg-colorAccent/15 text-colorAccent font-semibold rounded-md",
                outside:
                    "outside text-stone-400 opacity-50 aria-selected:bg-colorAccent/10 aria-selected:text-stone-400",
                disabled: "text-stone-400 opacity-50",
                range_middle: "aria-selected:bg-colorAccent/20 aria-selected:text-stone-800",
                hidden: "invisible",
                ...classNames,
            }}
            components={{
                Chevron: ({ orientation, ...rest }) =>
                    orientation === "left" ? (
                        <ChevronLeft className="size-4" {...rest} />
                    ) : (
                        <ChevronRight className="size-4" {...rest} />
                    ),
            }}
            {...props}
        />
    );
}

Calendar.displayName = "Calendar";

export { Calendar };
