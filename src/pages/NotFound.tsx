import { Link } from "react-router-dom";
import onboardingImg from "../assets/onBoarding/onBoarding.png";
import bgShape from "../assets/onBoarding/onBoardingBackgroundShape.png";

const NotFound = () => (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-8 text-center">
        <h1 className="text-xl  font-bold text-gray-900 mb-8">MeTime</h1>

        <div className="relative w-full flex items-center justify-center mb-8">
            <img src={bgShape} alt="" className="absolute w-full h-full object-contain" />
            <img src={onboardingImg} alt="Not found" className="relative z-10 w-56 object-contain" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h2>
        <p className="text-gray-400 text-sm mb-8">Oops! The page you're looking for doesn't exist.</p>

        <Link to="/home" className="w-full py-4 rounded-2xl text-white font-semibold text-sm bg-primary text-center">
            Go to Home
        </Link>
    </div>
);

export default NotFound;
