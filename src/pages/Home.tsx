import { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { Menu, Search, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import CancelModal from "../components/Model/CancelModal";
import { Card, CardContent } from "../components/ui/card";
import ServiceCard from "../components/ui/ServiceCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import homeCardBg from "../assets/home/HomeCardsBg.png";
import serviceCardBg from "../assets/home/ServiceCardBg.png";
import serviceCardBg1 from "../assets/home/ServiceCardBg1.png";

interface Appointment {
    id: number;
    day: string;
    month: string;
    service: string;
    with: string;
    datetime: string;
}

const heroCards = [
    { id: 1, title: "Find the best hair stylist for you." },
    { id: 2, title: "Book your perfect massage session." },
    { id: 3, title: "Glow up with our skincare experts." },
    { id: 4, title: "Nail art that speaks your style." },
];

const filterTabs = ["Recommended", "Packages", "Professionals", "Offers", "New"];

const upcomingAppointments: Appointment[] = [
    { id: 1, day: "19", month: "Oct", service: "Basic Pedicure", with: "with Paty", datetime: "Tuesday, 04:30pm" },
    { id: 2, day: "24", month: "Nov", service: "Hair Coloring", with: "with Sara", datetime: "Monday, 02:00pm" },
    { id: 3, day: "05", month: "Dec", service: "Deep Massage", with: "with Alex", datetime: "Friday, 11:00am" },
];

const serviceBgs = [serviceCardBg, serviceCardBg1];

const services = [
    { id: 1, name: "Haircut", time: 45, price: 90 },
    { id: 2, name: "Massage", time: 60, price: 60 },
    { id: 3, name: "Hair Coloring", time: 90, price: 120 },
    { id: 4, name: "Facial", time: 50, price: 75 },
    { id: 5, name: "Manicure", time: 30, price: 40 },
    { id: 6, name: "Pedicure", time: 45, price: 50 },
    { id: 7, name: "Keratin", time: 120, price: 180 },
    { id: 8, name: "Blow Dry", time: 30, price: 35 },
    { id: 9, name: "Scalp Treat", time: 40, price: 55 },
    { id: 10, name: "Eyebrow Shape", time: 20, price: 25 },
    { id: 11, name: "Waxing", time: 30, price: 45 },
    { id: 12, name: "Deep Cleanse", time: 60, price: 80 },
];

const Home = () => {
    const [activeTab, setActiveTab] = useState("Recommended");
    const [cancelId, setCancelId] = useState<number | null>(null);
    const [appointments, setAppointments] = useState<Appointment[]>(upcomingAppointments);
    const [searchQuery, setSearchQuery] = useState("");
    const debouncedSearch = useDebounce(searchQuery, 500);

    useEffect(() => {
        if (debouncedSearch) {
            console.log("Debounced search query:", debouncedSearch);
        }
    }, [debouncedSearch]);

    const handleConfirmCancel = () => {
        setAppointments((prev) => prev.filter((a) => a.id !== cancelId));
        setCancelId(null);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col gap-2 pb-8">

            {/* Header */}
            <div className="w-full text-center pt-4 pb-2 px-4">
                <h1 className="text-xl lg:text-2xl font-bold text-gray-900">MeTime</h1>
            </div>

            {/* Greeting */}
            <div className="px-4 mb-3 flex items-center gap-2">
                <Link to="/about" className="text-gray-800"><Menu size={28} /></Link>
                <h2 className="text-xl lg:text-2xl font-medium text-gray-900 flex-1">
                    Hello, <span className="text-primary">Carol</span>
                </h2>
                <Link to="/notifications" className="text-gray-800"><Bell size={28} /></Link>
            </div>

            {/* Search */}
            <div className="px-4 mb-4">
                <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-3">
                    <Search size={20} className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent text-sm lg:text-base text-gray-700 placeholder-gray-400 outline-none w-full"
                    />
                </div>
            </div>

            {/* Hero Carousel */}
            <div className="px-4 mb-5">
                <Swiper modules={[FreeMode]} freeMode slidesPerView="auto" spaceBetween={12} grabCursor>
                    {heroCards.map((card) => (
                        <SwiperSlide key={card.id} style={{ width: "280px" }}>
                            <Card className="relative overflow-hidden h-36 lg:h-44 border-0 rounded-2xl">
                                <img src={homeCardBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/30" />
                                <CardContent className="absolute bottom-0 left-0 p-4">
                                    <p className="text-white text-lg lg:text-2xl font-bold leading-tight">{card.title}</p>
                                </CardContent>
                            </Card>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Filter Tabs */}
            <div className="px-4 mb-5">
                <div className="md:hidden">
                    <Swiper modules={[FreeMode]} freeMode slidesPerView="auto" spaceBetween={10} grabCursor>
                        {filterTabs.map((tab) => (
                            <SwiperSlide key={tab} style={{ width: "auto" }}>
                                <button
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${activeTab === tab ? "bg-primary/50 border-primary text-gray-800" : "bg-white border-gray-200 text-gray-500"}`}
                                >
                                    {tab}
                                </button>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className="hidden md:flex gap-3">
                    {filterTabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2 rounded-full text-sm lg:text-base font-medium border transition-colors ${activeTab === tab ? "bg-primary/50 border-primary text-gray-800" : "bg-white border-gray-200 text-gray-500"}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Upcoming */}
            <div className="px-4 mb-6">
                <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-3">Upcoming</h3>
                <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:grid-cols-3">
                    {appointments.map((appt) => (
                        <Card key={appt.id} className="border-0 bg-gray-50 rounded-2xl shadow-none">
                            <CardContent className="flex items-center gap-4 px-4 py-3">
                                <div className="flex-shrink-0 px-4 py-2 rounded-xl flex flex-col items-center justify-center text-white font-bold bg-primary">
                                    <span className="text-base lg:text-lg leading-none">{appt.day}</span>
                                    <span className="text-sm lg:text-base">{appt.month}</span>
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-900 text-sm lg:text-base">{appt.service}</p>
                                    <p className="text-xs lg:text-sm text-gray-400">{appt.with}</p>
                                    <p className="text-sm lg:text-base font-bold text-gray-800 mt-1">{appt.datetime}</p>
                                </div>
                                <button
                                    onClick={() => setCancelId(appt.id)}
                                    className="text-xs lg:text-sm font-semibold"
                                    style={{ color: "#E8694A" }}
                                >
                                    Cancel
                                </button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <CancelModal open={cancelId !== null} onClose={() => setCancelId(null)} onConfirm={handleConfirmCancel} />

            {/* Services */}
            <div className="px-4">
                <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-3">Services</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {services.map((svc, i) => (
                        <Link key={svc.id} to="/services">
                            <ServiceCard name={svc.name} time={svc.time} price={svc.price} img={serviceBgs[i % serviceBgs.length]} />
                        </Link>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Home;