import { Link, useNavigate } from "react-router-dom";
import onboardingImg from "../../assets/onBoarding/onBoarding.png";
import { Button } from "@/components/UI/button";
const MeOnboarding = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col bg-white px-6 lg:px-12 py-8">

            {/* Top heading */}
            <div className="w-full text-center pt-2 lg:pt-8">
                <h1 className="text-xl lg:text-3xl font-bold text-gray-900 tracking-wide">MeTime</h1>
            </div>

            {/* Main content: image top on mobile, left on desktop | text bottom on mobile, right on desktop */}
            <div className="flex flex-col lg:flex-row flex-1 items-center justify-center gap-6 lg:gap-12 max-w-5xl mx-auto w-full mt-4 lg:mt-8">

                {/* Image */}
                <div className="flex-1 flex items-center justify-center relative mt-6 lg:mt-0">
                    <div className="absolute w-[75%] lg:w-[85%] h-[75%] lg:h-[85%] bg-[#f9d5d3] rounded-full blur-3xl lg:blur-2xl opacity-70" />
                    <img
                        src={onboardingImg}
                        alt="Woman meditating"
                        className="relative z-10 w-64 sm:w-80 lg:w-96 object-contain drop-shadow-lg"
                    />
                </div>

                {/* Text */}
                <div className="flex-1 flex flex-col justify-center text-center lg:text-left">
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight mb-3 lg:mb-5">
                        Welcome to <br /> The Gallery Salon!
                    </h2>
                    <p className="text-base lg:text-lg text-gray-500 font-medium leading-relaxed max-w-sm mx-auto lg:mx-0">
                        Follow the steps to schedule your next appointment with us.
                    </p>
                </div>
            </div>

            {/* Buttons — outside flex, center */}
            <div className="flex items-center justify-center gap-4 lg:gap-6 mt-8 pb-4">
                <Link
                    to="/home"
                    className="px-8 py-3 text-center font-semibold text-sm rounded-2xl text-primary"
                >
                    Skip
                </Link>
                <div className="w-40 lg:w-48">
                    <Button type="button" onClick={() => navigate("/services")}>Start</Button>
                </div>
            </div>

        </div>
    );
};

export default MeOnboarding;
