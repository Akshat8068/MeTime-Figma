import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

interface DotsProps {
    total: number;
    current: number;
}

const Dots = ({ total, current }: DotsProps) => (
    <div className="flex items-center justify-center gap-2 mb-6">
        {Array.from({ length: total }).map((_, i) => (
            <div
                key={i}
                className={`rounded-full transition-all ${i === current ? "w-8 h-2 bg-primary" : "w-2 h-2 bg-gray-200"}`}
            />
        ))}
    </div>
);

interface OnboardingLayoutProps {
    onBack?: () => void;
    dotsTotal?: number;
    dotsCurrent?: number;
    title?: string | ReactNode;
    subtitle?: string;
    footerText?: string;
    onFooter?: () => void;
    children: ReactNode;
}

const OnboardingLayout = ({
    onBack,
    dotsTotal,
    dotsCurrent = 0,
    title,
    subtitle,
    footerText,
    onFooter,
    children,
}: OnboardingLayoutProps) => (
    <div className="min-h-screen bg-white flex flex-col px-6 py-6 justify-between">
        {/* Header */}
        <div className="flex items-center justify-center relative mb-4">
            {onBack && (
                <button onClick={onBack} className="absolute left-0 text-gray-800">
                    <ArrowLeft size={22} />
                </button>
            )}
            <span className="text-xl font-bold text-gray-900">MeTime</span>
        </div>

        {/* Dots */}
        {dotsTotal && <Dots total={dotsTotal} current={dotsCurrent} />}

        {/* Title */}
        {title && (
            <div className="text-center mb-6">
                <h2 className="text-2xl lg:text-3xl font-semibold text-gray-900 leading-snug">
                    {title}
                </h2>
                {subtitle && (
                    <p className="mt-2 text-sm lg:text-base text-gray-400 font-medium leading-relaxed max-w-sm mx-auto">
                        {subtitle}
                    </p>
                )}
            </div>
        )}

        {/* Content */}
        <div className="flex flex-col items-center flex-1 justify-center">
            {children}
        </div>

        {/* Footer link */}
        {footerText && onFooter && (
            <button onClick={onFooter} className="mt-4 text-center text-primary font-bold text-sm lg:text-base w-full py-2">
                {footerText}
            </button>
        )}
    </div>
);

export { Dots };
export default OnboardingLayout;
