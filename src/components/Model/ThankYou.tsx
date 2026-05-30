import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "../ui/button";

interface ThankYouProps {
    dateLabel: string;
    timeLabel: string;
    onClose?: () => void;
}

const ThankYou = ({ dateLabel, timeLabel, onClose }: ThankYouProps) => {
    const navigate = useNavigate();

    const handleMainPage = () => {
        onClose?.();
        navigate("/home");
    };

    const handleKeepBooking = () => {
        onClose?.();
        navigate("/book-appointments");
    };

    return (
        <div className="flex flex-col items-center justify-between h-full px-6 py-12 min-h-[500px]">
            <div className="flex-1 flex flex-col items-center justify-center gap-6 lg:gap-8">
                {/* Heart */}
                <div className="w-32 h-32 lg:w-36 lg:h-36 rounded-full bg-primary/30 flex items-center justify-center">
                    <Heart size={64} className="text-red-500 fill-red-500" />
                </div>

                {/* Title */}
                <h1 className="text-xl lg:text-2xl font-semibold text-gray-900 text-center leading-snug">
                    Thank you for booking<br />with <span className="font-bold">MeTime</span>
                </h1>

                {/* Details */}
                <div className="flex flex-col items-center gap-2 text-gray-400 text-sm lg:text-base font-medium text-center">
                    <p>Your booking details:</p>
                    <p className="text-gray-800 text-base lg:text-lg">{dateLabel} &nbsp; {timeLabel}</p>
                    <p>At The Gallery Salon</p>
                    <p className="text-gray-900 font-semibold underline text-sm lg:text-base">
                        8502 Preston Rd. Inglewood
                    </p>
                </div>
            </div>

            {/* Buttons: col on mobile, row on md+ */}
            <div className="w-full flex flex-col md:flex-row gap-3 mt-6">
                <Button type="button" onClick={handleKeepBooking}>Keep booking</Button>
                <button
                    onClick={handleMainPage}
                    className="w-full py-4 text-center text-primary text-sm lg:text-base font-bold rounded-2xl border border-primary md:border-primary"
                >
                    Main page
                </button>
            </div>
        </div>
    );
};

export default ThankYou;
