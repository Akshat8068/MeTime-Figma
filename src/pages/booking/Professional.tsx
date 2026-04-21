import { ArrowRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import OnboardingLayout from "../../layout/OnboardingLayout";
import { professionals, specialtyByCategory, professionalImg, type Professional } from "../../components/steps/onboardingData";
import { useBooking } from "../../context/BookingContext";
import { Card, CardContent } from "@/components/UI/card";
import { Button } from "@/components/UI/button";

const ProfessionalPage = () => {
    const navigate = useNavigate();
    const { category, professional, setProfessional } = useBooking();
    const specialty = specialtyByCategory[category ?? "nail"] ?? "Specialist";

    const handleSelect = (id: number) => {
        setProfessional(id);
        navigate("/book-appointment");
    };

    return (
        <OnboardingLayout
            onBack={() => navigate(-1)}
            dotsTotal={4}
            dotsCurrent={2}
            title={<>Choose a professional &<br />see the slots available</>}
            footerText="I don't have a preference"
            onFooter={() => navigate("/home")}
        >
            <div className="w-full max-w-sm md:max-w-2xl lg:max-w-5xl mx-auto">

                {/* Mobile: list view */}
                <div className="flex flex-col gap-2 md:hidden">
                    {professionals.map((pro: Professional) => {
                        const isSel = professional === pro.id;
                        return (
                            <Card
                                key={pro.id}
                                className="border-0 shadow-none rounded-2xl transition-colors cursor-pointer"
                                style={{ backgroundColor: isSel ? "#FDCCC540" : "transparent" }}
                                onClick={() => handleSelect(pro.id)}
                            >
                                <CardContent className="flex items-center gap-4 px-4 py-4">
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
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* md+: card grid view */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {professionals.map((pro: Professional) => {
                        const isSel = professional === pro.id;
                        return (
                            <Card
                                key={pro.id}
                                className="rounded-2xl overflow-hidden bg-white shadow-sm border-gray-100 transition-all"
                                style={{ outline: isSel ? "2px solid #FDCCC5" : "none" }}
                            >
                                <img
                                    src={professionalImg}
                                    alt={pro.name}
                                    className="w-full h-48 lg:h-56 object-cover"
                                />
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="font-semibold text-gray-900 text-base lg:text-lg">{pro.name}</p>
                                        <div className="flex items-center gap-1">
                                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                            <span className="text-sm lg:text-base font-medium text-gray-700">{pro.rating.toFixed(1)}</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm lg:text-base mb-4">{specialty}</p>
                                    <Button
                                        type="button"
                                        onClick={() => handleSelect(pro.id)}
                                        className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-primary text-gray-700 hover:text-white text-sm lg:text-base font-medium"
                                        size="sm"
                                    >
                                        <ArrowRight size={18} />
                                    </Button>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

            </div>
        </OnboardingLayout>
    );
};

export default ProfessionalPage;
