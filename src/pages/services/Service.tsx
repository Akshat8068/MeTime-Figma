import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import nailMain from "../../assets/onBoarding/nail/main.png";
import OnboardingLayout from "../../layout/OnboardingLayout";
import { servicesByCategory, type Service as ServiceType } from "../../components/steps/onboardingData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBooking } from "../../context/BookingContext";

const Service = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setService } = useBooking();
    const category: string = location.state?.category ?? "nail";
    const [selected, setSelected] = useState<number | null>(null);

    const services: ServiceType[] = servicesByCategory[category] ?? servicesByCategory["nail"];

    const handleArrow = (svcId: number) => {
        setSelected(svcId);
        setService(svcId);
        navigate("/book-appointments");
    };

    return (
        <OnboardingLayout
            onBack={() => navigate("/services")}
            dotsTotal={4}
            dotsCurrent={1}
            title={<>Now, choose one<br />that fit your needs:</>}
            footerText="Skip"
            onFooter={() => navigate("/home")}
        >
            <div className="w-full max-w-sm md:max-w-2xl lg:max-w-5xl mx-auto">

                {/* Mobile: list view */}
                <div className="flex flex-col gap-1 md:hidden">
                    {services.map((svc) => {
                        const isSel = selected === svc.id;
                        return (
                            <div
                                key={svc.id}
                                className="flex items-center gap-4 px-3 py-3 rounded-2xl transition-colors"
                                style={{ backgroundColor: isSel ? "#FDCCC540" : "transparent" }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelected(svc.id)}
                                    className="flex items-center gap-4 flex-1 text-left"
                                >
                                    <img src={nailMain} alt={svc.name} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-900 text-base">{svc.name}</p>
                                        <p className="text-gray-400 text-base font-medium">${svc.price}</p>
                                    </div>
                                </button>
                                <Button
                                    type="button"
                                    onClick={() => handleArrow(svc.id)}
                                    size="icon"
                                    className={`w-10 h-10 rounded-full flex-shrink-0 ${isSel ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-500"}`}
                                >
                                    <ArrowRight size={20} />
                                </Button>
                            </div>
                        );
                    })}
                </div>

                {/* md+: card grid view */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.map((svc) => {
                        const isSel = selected === svc.id;
                        return (
                            <Card
                                key={svc.id}
                                className="rounded-2xl overflow-hidden bg-white shadow-sm border-gray-100 transition-all w-4/5"
                                style={{ outline: isSel ? "2px solid #FDCCC5" : "none" }}
                            >
                                <img src={nailMain} alt={svc.name} className="w-full h-48 lg:h-52 object-cover" />
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <p className="font-semibold text-gray-900 text-base lg:text-lg">{svc.name}</p>
                                        <p className="text-primary font-bold text-base lg:text-lg">${svc.price}</p>
                                    </div>
                                    <Button
                                        type="button"
                                        onClick={() => handleArrow(svc.id)}
                                        className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-primary text-gray-700 hover:text-white font-medium text-sm lg:text-base"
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

export default Service;
