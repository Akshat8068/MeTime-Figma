import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Step1Category from "../../components/steps/Step1Category";
import Step2Service from "../../components/steps/Step2Service";
import { useBooking } from "../../context/BookingContext";

const IS_LOGGED_IN = true;

const OnboardingFlow = () => {
    const navigate = useNavigate();
    const { setCategory, setService } = useBooking();
    const [isLoggedIn] = useState(IS_LOGGED_IN);
    const [step, setStep] = useState(0);
    const [localCategory, setLocalCategory] = useState<string | null>(null);
    const [localService, setLocalService] = useState<number | null>(null);
    const [showAuth, setShowAuth] = useState(false);

    const goHome = () => navigate("/home");

    const handleCategorySelect = (catId: string) => {
        setLocalCategory(catId);
        setCategory(catId);
        if (!isLoggedIn) {
            setShowAuth(true);
        } else {
            setStep(1);
        }
    };

    return (
        <>
            {step === 0 && (
                <Step1Category
                    selected={localCategory}
                    onSelect={handleCategorySelect}
                    onSkip={goHome}
                    showAuth={showAuth}
                    onCloseAuth={() => setShowAuth(false)}
                />
            )}
            {step === 1 && (
                <Step2Service
                    category={localCategory}
                    selected={localService}
                    onSelect={(svc) => { setLocalService(svc); setService(svc); }}
                    onArrow={(svc) => { setLocalService(svc); setService(svc); navigate("/book-appointments"); }}
                    onSkip={goHome}
                    onBack={() => setStep(0)}
                />
            )}
        </>
    );
};

export default OnboardingFlow;
