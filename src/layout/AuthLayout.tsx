import { Outlet } from "react-router-dom";
import onboardingImg from "../assets/onBoarding/onBoarding.png";

const AuthLayout = () => {

    return (
        <div className="min-h-screen bg-white flex ">

            <div className="hidden md:flex flex-col lg:flex-row flex-1 items-center justify-center gap-6 lg:gap-12 max-w-5xl mx-auto w-full mt-4 lg:mt-8">
                <div className="flex-1 flex items-center justify-center relative mt-6 lg:mt-0">
                    <div className="absolute w-[75%] lg:w-[85%] h-[75%] lg:h-[85%] bg-[#f9d5d3] rounded-full blur-3xl lg:blur-2xl opacity-70" />
                    <img
                        src={onboardingImg}
                        alt="Woman meditating"
                        className="relative z-10 w-64 sm:w-80 lg:w-96 object-contain drop-shadow-lg"
                    />
                </div>
                {/* Left text */}
                <div className="flex-1 flex flex-col justify-center text-center lg:text-left">
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight mb-3 lg:mb-5">
                        Welcome to <br /> The Gallery Salon!
                    </h2>
                    <p className="text-base lg:text-lg text-gray-500 font-medium leading-relaxed max-w-sm mx-auto lg:mx-0">
                        Follow the steps to schedule your next appointment with us.
                    </p>


                </div>

            </div>
            <div className="flex-1 flex flex-col px-6 py-8 max-w-lg mx-auto w-full">
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
