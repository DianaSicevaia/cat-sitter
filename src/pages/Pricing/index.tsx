import { BasePackage } from "../../widgets/pricing/BasePackage";
import { DaysSelector } from "../../widgets/pricing/DaysSelector";
import { ExtraServices } from "../../widgets/pricing/ExtraServices";
import { Summary } from "../../widgets/pricing/Summary";

export const Pricing = () => {
    return (
        <div className="flex items-start gap-10 p-8">
            {/* LEFT COLUMN */}
            <DaysSelector />

            {/* RIGHT CONTENT */}
            <div className="flex-1">
                {/* TOP GRID */}
                <div className="grid grid-cols-2 gap-6">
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
