import { Link, useNavigate } from "react-router-dom";
import { Phone, MessageSquare, MapPin, Share2, Star, ArrowLeft, LogOut } from "lucide-react";
import aboutBg from "../assets/home/AboutBg.png";
import { useLogoutMutation } from "../store/api/authApi";
import { logout as logoutAction } from "../store/slices/authSlice";
import { useDispatch } from "react-redux";

const offers = [
    { id: 1, discount: "10% off", detail: "use code FREE10" },
    { id: 2, discount: "30% off on Debit Card", detail: "No coupon required" },
    { id: 3, discount: "20% off on First Visit", detail: "use code FIRST20" },
    { id: 4, discount: "15% off on Weekdays", detail: "Mon–Thu only" },
];

const actions = [
    { icon: Phone, label: "Call" },
    { icon: MessageSquare, label: "Message" },
    { icon: MapPin, label: "Directions" },
    { icon: Share2, label: "Share" },
];

const StarRow = ({ filled }: { filled: number }) =>
    Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={18} className={i < filled ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"} />
    ));

const About = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [logoutMutation] = useLogoutMutation();

    const handleLogout = async () => {
        await logoutMutation();
        dispatch(logoutAction());
        navigate("/");
    };

    return (<div className="min-h-screen bg-white flex flex-col">

        {/* ── MOBILE layout ── */}
        <div className="lg:hidden flex flex-col">
            {/* Hero */}
            <div className="relative w-full h-64">
                <img src={aboutBg} alt="Salon" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-4">
                    <Link to="/home" className="text-white"><ArrowLeft size={28} /></Link>
                    <span className="text-white font-semibold text-base">MeTime</span>
                    <button onClick={handleLogout} className="text-white"><LogOut size={28} /></button>
                </div>
                <div className="absolute bottom-4 left-4">
                    <h1 className="text-white text-2xl font-bold">The Gallery Salon</h1>
                    <p className="text-white/80 text-sm mt-1">8502 Preston Rd, Inglewood • $$</p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-around px-4 py-5 border-b border-gray-100">
                {actions.map(({ icon: Icon, label }) => (
                    <button key={label} className="flex flex-col items-center gap-1">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                            <Icon size={20} className="text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">{label}</span>
                    </button>
                ))}
            </div>

            {/* Offers */}
            <div className="flex overflow-x-auto gap-3 px-4 py-4 scrollbar-hide">
                {offers.map((offer) => (
                    <div key={offer.id} className="flex-shrink-0 flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 min-w-44">
                        <span className="text-2xl">🌸</span>
                        <div>
                            <p className="text-sm font-bold text-gray-900">{offer.discount}</p>
                            <p className="text-xs text-gray-400">{offer.detail}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Reviews */}
            <ReviewSection />
        </div>

        {/* ── LG layout ── */}
        <div className="hidden lg:flex flex-col">
            {/* Top bar */}
            <div className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
                <Link to="/home" className="text-gray-800"><ArrowLeft size={24} /></Link>
                <span className="font-bold text-xl text-gray-900">MeTime</span>
                <button onClick={handleLogout} className="text-gray-600"><LogOut size={24} /></button>
            </div>

            <div className="flex gap-8 px-8 py-8 max-w-6xl mx-auto w-full">

                {/* Left: Hero image */}
                <div className="w-80 xl:w-96 flex-shrink-0">
                    <div className="relative rounded-3xl overflow-hidden h-96 xl:h-[480px]">
                        <img src={aboutBg} alt="Salon" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        <div className="absolute bottom-5 left-5">
                            <h1 className="text-white text-3xl font-bold">The Gallery Salon</h1>
                            <p className="text-white/80 text-base mt-1">8502 Preston Rd, Inglewood • $$</p>
                        </div>
                    </div>
                </div>

                {/* Right: Actions + Offers + Reviews */}
                <div className="flex-1 flex flex-col gap-6">

                    {/* Actions */}
                    <div className="flex gap-4">
                        {actions.map(({ icon: Icon, label }) => (
                            <button key={label} className="flex flex-col items-center gap-2 flex-1 py-4 bg-gray-50 rounded-2xl hover:bg-primary/10 transition-colors">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                    <Icon size={22} className="text-gray-700" />
                                </div>
                                <span className="text-sm text-gray-600 font-medium">{label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Offers */}
                    <div>
                        <h2 className="text-base font-bold text-gray-900 mb-3">Offers & Deals</h2>
                        <div className="grid grid-cols-2 gap-3">
                            {offers.map((offer) => (
                                <div key={offer.id} className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 bg-primary/5">
                                    <span className="text-2xl">🌸</span>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">{offer.discount}</p>
                                        <p className="text-xs text-gray-400">{offer.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Reviews */}
                    <ReviewSection />
                </div>
            </div>
        </div>
    </div>
    );
};

const ReviewSection = () => (
    <div className="px-4 lg:px-0 pt-2 pb-8">
        <h2 className="text-base lg:text-lg font-bold text-gray-900 mb-1">Customer reviews</h2>
        <p className="text-sm lg:text-base font-semibold text-gray-900">4.8 out of 5</p>
        <p className="text-xs lg:text-sm text-gray-400 mb-4">27 global ratings</p>
        <div className="flex flex-col gap-2 mb-6">
            {[
                { stars: 5, pct: 80 },
                { stars: 4, pct: 10 },
                { stars: 3, pct: 5 },
                { stars: 2, pct: 5 },
                { stars: 1, pct: 0 },
            ].map(({ stars, pct }) => (
                <div key={stars} className="flex items-center gap-3">
                    <div className="flex"><StarRow filled={stars} /></div>
                    <span className="text-xs lg:text-sm text-gray-500 w-8">{pct}%</span>
                </div>
            ))}
        </div>
        <button className="w-full py-4 border border-gray-200 rounded-2xl text-gray-800 font-semibold text-sm lg:text-base">
            Write a review
        </button>
    </div>
);

export default About;
