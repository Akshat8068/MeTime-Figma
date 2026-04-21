import OnboardingLayout from "../../layout/OnboardingLayout";
import AuthModal from "../Model/AuthModal";
import { categories, type Category } from "./onboardingData";

interface Step1CategoryProps {
    selected: string | null;
    onSelect: (id: string) => void;
    onSkip: () => void;
    showAuth: boolean;
    onCloseAuth: () => void;
}

const Step1Category = ({ selected, onSelect, onSkip, showAuth, onCloseAuth }: Step1CategoryProps) => (
    <OnboardingLayout
        dotsTotal={4}
        dotsCurrent={0}
        title="Please, choose a service:"
        subtitle="Indulge in a moment of tranquility with our curated wellness experiences."
        footerText="Skip"
        onFooter={onSkip}
    >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 w-full max-w-sm lg:max-w-5xl mx-auto">
            {categories.map((cat: Category) => (
                <button
                    key={cat.id}
                    onClick={() => onSelect(cat.id)}
                    className="relative flex flex-col items-center rounded-2xl overflow-hidden transition-all w-full group"
                    style={{ outline: selected === cat.id ? "2px solid #FDCCC5" : "none" }}
                >
                    {/* Image */}
                    <div className="w-full h-40 md:h-52 lg:h-64 relative overflow-hidden rounded-2xl">
                        <img
                            src={cat.img}
                            alt={cat.name}
                            className="w-full h-full object-cover"
                        />
                        {/* lg: overlay text on image */}
                        <div className="hidden lg:flex absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl flex-col justify-end p-4">
                            <span className="text-white text-base font-semibold">{cat.name}</span>
                            {cat.subtitle && (
                                <span className="text-white/70 text-xs mt-0.5">{cat.subtitle}</span>
                            )}
                        </div>
                    </div>
                    {/* Mobile: text below image */}
                    <span className="lg:hidden mt-2 text-sm lg:text-base font-medium text-gray-800">{cat.name}</span>
                </button>
            ))}
        </div>

        <AuthModal open={showAuth} onClose={onCloseAuth} />
    </OnboardingLayout>
);

export default Step1Category;
