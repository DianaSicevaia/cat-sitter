import { PawPrint } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { useLocalize } from "../hooks/useLang";

interface LogoProps {
    className?: string;
    withIcon?: boolean;
}

export const Logo = ({ className, withIcon = true }: LogoProps) => {
    const { t } = useTranslation();
    const localize = useLocalize();

    return (
        <Link
            to={localize("/")}
            className={cn("flex items-center gap-2 font-serif text-xl font-bold", className)}
        >
            {withIcon && <PawPrint className="size-5 -rotate-12 text-colorAccent" />}
            {t("landing.brand")}
        </Link>
    );
};
