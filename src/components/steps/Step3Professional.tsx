import { ArrowRight, Star } from "lucide-react";
import OnboardingLayout from "../../layout/OnboardingLayout";
import { professionals, specialtyByCategory, professionalImg, type Professional } from "./onboardingData";

interface Step3ProfessionalProps {
    category: string | null;
    selected: number | null;
    onSelect: (pro: number) => void;
    onSkip: () => void;
    onBack: () => void;
}

const Step3Professional = ({ category, selected, onSelect, onSkip, onBack }: Step3ProfessionalProps) => {
    const specialty = specialtyByCategory[category ?? "nail"] ?? "Specialist";

    return (
        <OnboardingLayout
            onBack={onBack}
            dotsTotal={4}
            dotsCurrent={2}
            title={<>Choose a professional &<br />see the slots available</>}
            footerText="I don't have a preference"
            onFooter={onSkip}
        >
            <div className="w-full max-w-sm md:max-w-2xl lg:max-w-5xl mx-auto">

                {/* Mobile: list view */}
                <div className="flex flex-col gap-2 md:hidden">
                    {professionals.map((pro: Professional) => {
                        const isSel = selected === pro.id;
                        return (
                            <button
                                key={pro.id}
                                onClick={() => onSelect(pro.id)}
                                className="flex items-center gap-4 px-4 py-4 rounded-2xl transition-colors w-full text-left"
                                style={{ backgroundColor: isSel ? "#FDCCC540" : "transparent" }}
                            >
                                <img
                                    src={professionalImg}
                                    alt={pro.name}
                                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                                />
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-900 text-base">{pro.name}</p>
                                    <p className="text-gray-400 text-sm">{specialty}</p>
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    <Star size={15} className="text-yellow-400 fill-yellow-400" />
                                    <span className="text-sm font-medium text-gray-700">{pro.rating.toFixed(1)}</span>
                                    {isSel && (
                                        <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center ml-1">
                                            <ArrowRight size={16} className="text-white" />
                                        </div>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* md+ card grid view */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {professionals.map((pro: Professional) => {
                        const isSel = selected === pro.id;
                        return (
                            <div
                                key={pro.id}
                                className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 transition-all"
                                style={{ outline: isSel ? "2px solid #FDCCC5" : "none" }}
                            >
                                <img
                                    src={professionalImg}
                                    alt={pro.name}
                                    className="w-full h-48 lg:h-56 object-cover"
                                />
                                <div className="p-4">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="font-semibold text-gray-900 text-base lg:text-lg">{pro.name}</p>
                                        <div className="flex items-center gap-1">
                                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                            <span className="text-sm lg:text-base font-medium text-gray-700">{pro.rating.toFixed(1)}</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm lg:text-base mb-4">{specialty}</p>
                                    <button
                                        onClick={() => onSelect(pro.id)}
                                        className="w-full flex items-center justify-center py-2.5 rounded-xl bg-gray-100 hover:bg-[#FDCCC5] transition-colors text-gray-700 hover:text-white text-sm lg:text-base font-medium"
                                    >
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </OnboardingLayout>
    );
};

export default Step3Professional;
