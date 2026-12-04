import { BasePackage } from "../../widgets/pricing/BasePackage";
import { DaysSelector } from "../../widgets/pricing/DaysSelector";
import { ExtraServices } from "../../widgets/pricing/ExtraServices";
import { Summary } from "../../widgets/pricing/Summary";
import { useTranslation } from "react-i18next";
import { usePageMeta } from "../../shared/hooks/usePageMeta";

export const Pricing = () => {
    const { t } = useTranslation();
    usePageMeta(t("seo.pricing.title"), t("seo.pricing.description"));

    return (
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:p-8 lg:flex-row lg:items-start lg:gap-10">
            {/* LEFT COLUMN */}
            <DaysSelector />

            {/* RIGHT CONTENT */}
            <div className="w-full min-w-0 flex-1">
                {/* TOP GRID */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <BasePackage />

                    <ExtraServices />
                </div>

                {/* SUMMARY */}
                <div className="mt-6">
                    <Summary />
                </div>
            </div>
        </div>
    );
};
