import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export const SectionHeading = ({ title, subtitle, className }: SectionHeadingProps) => (
    <div className={cn("text-center", className)}>
        <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-6 text-sm text-stone-500 md:text-base">{subtitle}</p>}
    </div>
);
