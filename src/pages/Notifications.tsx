import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/UI/tabs";
import { Card, CardContent } from "@/components/UI/card";
import CancelModal from "@/components/Model/CancelModal";
import PageHeader from "@/components/UI/PageHeader";

interface Booking {
    id: number;
    salon: string;
    pro: string;
    dist: string;
    services: string;
    date: string;
    price: number;
}

const pastBookings: Booking[] = [
    { id: 1, salon: "Luna's Salon", pro: "Paty Sinclair", dist: "5.0 Kms", services: "Basic Manicure 1 x", date: "8 Mar 2022", price: 30 },
    { id: 2, salon: "The Gallery Salon", pro: "Anna Smith", dist: "5.0 Kms", services: "Basic Manicure 1 x + Basic Pedicure 1 x", date: "12 May 2022", price: 65 },
    { id: 3, salon: "The Gallery Salon", pro: "Anna Smith", dist: "5.0 Kms", services: "Acrylic Extensions 1 x + Gel Manicure 1 x", date: "8 Sep 2023", price: 150 },
];

const initUpcoming: Booking[] = [
    { id: 1, salon: "The Gallery Salon", pro: "Anna Smith", dist: "5.0 Kms", services: "Acrylic Extensions 1 x + Gel Manicure 1 x", date: "19 Oct 2023", price: 150 },
    { id: 2, salon: "The Gallery Salon", pro: "Anna Smith", dist: "5.0 Kms", services: "Gel Pedicure 1 x", date: "31 Oct 2023", price: 55 },
];

interface BookingCardProps {
    booking: Booking;
    showCancel?: boolean;
    onCancel?: (id: number) => void;
}

const BookingCard = ({ booking, showCancel, onCancel }: BookingCardProps) => (
    <Card className="rounded-none border-0 border-b border-gray-200 shadow-none last:border-b-0">
        <CardContent className="px-0 py-4">
            <p className="font-bold text-gray-900 text-sm sm:text-base md:text-lg">{booking.salon}</p>
            <p className="text-gray-500 text-sm sm:text-base mt-0.5">with {booking.pro} • {booking.dist}</p>
            <p className="text-gray-500 text-sm sm:text-base">{booking.services}</p>
            <p className="font-semibold text-gray-800 text-sm sm:text-base mt-1">
                {booking.date} • ${booking.price}
            </p>
            {showCancel && onCancel && (
                <button
                    onClick={() => onCancel(booking.id)}
                    className="mt-2 text-sm sm:text-base font-semibold"
                    style={{ color: "#E8694A" }}
                >
                    Cancel
                </button>
            )}
        </CardContent>
    </Card>
);

const Notifications = () => {
    const navigate = useNavigate();
    const [upcoming, setUpcoming] = useState<Booking[]>(initUpcoming);
    const [cancelId, setCancelId] = useState<number | null>(null);

    const handleConfirmCancel = () => {
        setUpcoming((prev) => prev.filter((b) => b.id !== cancelId));
        setCancelId(null);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 py-6">
            <PageHeader onBack={() => navigate(-1)} />

            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">Your Bookings</h1>

            <Tabs defaultValue="upcoming">
                <TabsList className="w-full bg-transparent p-0 h-auto border-b border-gray-200 mb-4 gap-0">
                    <TabsTrigger
                        value="past"
                        className="flex-1 rounded-none border-b-2 border-transparent pb-2 text-sm sm:text-base font-medium capitalize
              text-gray-400 data-[state=active]:bg-transparent data-[state=active]:shadow-none
              data-[state=active]:text-[#FDCCC5] data-[state=active]:border-[#FDCCC5]"
                    >
                        Past
                    </TabsTrigger>
                    <TabsTrigger
                        value="upcoming"
                        className="flex-1 rounded-none border-b-2 border-transparent pb-2 text-sm sm:text-base font-medium capitalize
              text-gray-700 data-[state=active]:bg-transparent data-[state=active]:shadow-none
              data-[state=active]:text-gray-900 data-[state=active]:border-[#FDCCC5]"
                    >
                        Upcoming
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="past">
                    {pastBookings.map((b) => (
                        <BookingCard key={b.id} booking={b} showCancel={false} />
                    ))}
                </TabsContent>

                <TabsContent value="upcoming">
                    {upcoming.length === 0 ? (
                        <p className="text-gray-400 text-lg font-semibold text-center mt-8">No upcoming bookings</p>
                    ) : (
                        upcoming.map((b) => (
                            <BookingCard key={b.id} booking={b} showCancel onCancel={setCancelId} />
                        ))
                    )}
                </TabsContent>
            </Tabs>

            <CancelModal
                open={cancelId !== null}
                onClose={() => setCancelId(null)}
                onConfirm={handleConfirmCancel}
            />
        </div>
    );
};

export default Notifications;
