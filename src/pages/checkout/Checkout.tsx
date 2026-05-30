import { useState } from "react";
import { CreditCard, MapPin, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import OnboardingLayout from "../../layout/OnboardingLayout";
import { Button } from "../../components/ui/button";
import PaymentModal from "../../components/Model/PaymentModal";
import ThankYou from "../../components/Model/ThankYou";
import type { PaymentMethod } from "../../components/Model/PaymentModal";
import { weekDates, professionals, servicesByCategory } from "../../components/steps/onboardingData";
import { useBooking } from "../../context/BookingContext";

const Checkout = () => {
    const navigate = useNavigate();
    const { professional, service, selectedDate, selectedTime, category } = useBooking();

    const [showModal, setShowModal] = useState(false);
    const [payMethod, setPayMethod] = useState<PaymentMethod | null>(null);
    const [showThankYou, setShowThankYou] = useState(false);

    const pro = professionals.find((p) => p.id === professional) ?? professionals[0];
    const allServices = servicesByCategory[category ?? "nail"] ?? [];
    const svc = allServices.find((s) => s.id === service) ?? allServices[0];

    const dateLabel = selectedDate != null
        ? `${weekDates[selectedDate].day}, ${weekDates[selectedDate].date}`
        : "—";
    const serviceLabel = svc ? `${svc.name} with ${pro.name.split(" ")[0]}` : "—";
    const price = svc?.price ?? 0;

    const handleBook = () => setShowThankYou(true);
    const onBack = () => navigate(-1);

    return (
        <>
            {/* MOBILE */}
            <div className="md:hidden">
                <OnboardingLayout
                    onBack={onBack}
                    dotsTotal={4}
                    dotsCurrent={3}
                    title={<>Please check the details and<br />confirm your appointment</>}
                >
                    <div className="w-full">
                        <div className="border-t border-gray-100 mb-2" />
                        <div className="flex flex-col divide-y divide-gray-100">
                            <Row label="Date" value={`${dateLabel}  ${selectedTime ?? "—"}`} />
                            <Row label="Service" value={serviceLabel} />
                            <Row label="Location" value="8502 Preston Rd. Inglewood" underline />
                            <button onClick={() => setShowModal(true)} className="flex items-center justify-between py-4 w-full">
                                <span className="text-gray-400 text-sm">Payment</span>
                                <div className="flex items-center gap-2">
                                    {payMethod
                                        ? <><span className="text-lg">{payMethod.icon}</span><span className="text-gray-900 text-sm font-medium">{payMethod.label}</span></>
                                        : <><CreditCard size={16} className="text-gray-400" /><span className="text-gray-400 text-sm">Select method</span></>
                                    }
                                </div>
                            </button>
                            <Row label="Total" value={`${price}`} bold />
                        </div>
                        <div className="mt-6"><Button type="button" onClick={handleBook}>Book</Button></div>
                    </div>
                </OnboardingLayout>
            </div>

            {/* MD/LG */}
            <div className="hidden md:flex min-h-screen bg-white flex-col px-8 py-6">
                <div className="flex items-center justify-center relative mb-6">
                    <button onClick={onBack} className="absolute left-0 text-gray-800">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
                    </button>
                    <span className="text-xl font-bold text-gray-900">Checkout</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-6">
                    {[0, 1, 2, 3].map((i) => (
                        <div key={i} className={`rounded-full transition-all ${i === 3 ? "w-8 h-2 bg-primary" : "w-2 h-2 bg-gray-200"}`} />
                    ))}
                </div>
                <h2 className="text-2xl lg:text-3xl font-semibold text-gray-900 text-center mb-8">
                    Please check the details and confirm your appointment
                </h2>
                <div className="flex gap-6 lg:gap-8 max-w-4xl mx-auto w-full">
                    <div className="flex-1 flex flex-col gap-4">
                        <div className="rounded-2xl border border-gray-100 bg-primary/5 p-5">
                            <div className="flex items-center gap-2 mb-4">
                                <Calendar size={16} className="text-gray-500" />
                                <span className="font-semibold text-sm lg:text-base text-gray-700">Appointment Details</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs lg:text-sm text-gray-400 uppercase tracking-wide mb-1">Date & Time</p>
                                    <p className="font-semibold text-sm lg:text-base text-gray-900">{dateLabel}</p>
                                    <p className="text-sm lg:text-base text-gray-500">at {selectedTime ?? "—"}</p>
                                </div>
                                <div>
                                    <p className="text-xs lg:text-sm text-gray-400 uppercase tracking-wide mb-1">Service & Artisan</p>
                                    <p className="font-semibold text-sm lg:text-base text-gray-900">{svc?.name ?? "—"}</p>
                                    <p className="text-sm lg:text-base text-primary">with {pro.name.split(" ")[0]}</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-2xl border border-gray-100 bg-primary/5 p-5">
                            <div className="flex items-center gap-2 mb-4">
                                <MapPin size={16} className="text-gray-500" />
                                <span className="font-semibold text-sm lg:text-base text-gray-700">Sanctuary Location</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-20 h-16 lg:w-24 lg:h-20 rounded-xl bg-gray-200 flex items-center justify-center flex-shrink-0">
                                    <MapPin size={20} className="text-gray-400" />
                                </div>
                                <div>
                                    <p className="font-semibold text-sm lg:text-base text-gray-900">8502 Preston Rd.</p>
                                    <p className="text-sm lg:text-base text-gray-500">Inglewood, CA 90201</p>
                                    <p className="text-sm lg:text-base text-primary font-medium mt-1 underline cursor-pointer">Get Directions ↗</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-2xl border border-gray-100 bg-primary/5 p-5">
                            <div className="flex items-center gap-2 mb-4">
                                <CreditCard size={16} className="text-gray-500" />
                                <span className="font-semibold text-sm lg:text-base text-gray-700">Payment Method</span>
                            </div>
                            <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100">
                                {payMethod ? (
                                    <>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl">{payMethod.icon}</span>
                                            <p className="font-semibold text-sm lg:text-base text-gray-900">{payMethod.label}</p>
                                        </div>
                                        <button onClick={() => setShowModal(true)} className="text-primary text-sm lg:text-base font-semibold">Change</button>
                                    </>
                                ) : (
                                    <>
                                        <div className="flex items-center gap-3">
                                            <CreditCard size={20} className="text-gray-400" />
                                            <p className="text-sm lg:text-base text-gray-400">No payment method</p>
                                        </div>
                                        <button onClick={() => setShowModal(true)} className="text-primary text-sm lg:text-base font-semibold">Add</button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="w-64 lg:w-72 flex-shrink-0">
                        <div className="rounded-2xl border border-gray-100 bg-primary/5 p-5 sticky top-6">
                            <h3 className="font-semibold text-base lg:text-lg text-gray-900 mb-4">Order Summary</h3>
                            <div className="flex flex-col gap-3 mb-4">
                                <div className="flex justify-between">
                                    <span className="text-sm lg:text-base text-gray-900 font-medium">{svc?.name ?? "Service"}</span>
                                    <span className="text-sm lg:text-base font-semibold text-gray-900">${price}.00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm lg:text-base text-gray-400">Service Fee</span>
                                    <span className="text-sm lg:text-base text-gray-400">$0.00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm lg:text-base text-gray-400">Tax</span>
                                    <span className="text-sm lg:text-base text-gray-400">$0.00</span>
                                </div>
                            </div>
                            <div className="border-t border-gray-200 pt-3 mb-5">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-base lg:text-lg text-gray-900">Total</span>
                                    <span className="font-bold text-base lg:text-lg text-gray-900">${price}</span>
                                </div>
                            </div>
                            <Button type="button" onClick={handleBook}>Book</Button>
                        </div>
                    </div>
                </div>
            </div>

            <PaymentModal open={showModal} onClose={() => setShowModal(false)} onSelect={setPayMethod} />

            {showThankYou && (
                <>
                    <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setShowThankYou(false)} />
                    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
                        <div className="bg-white w-full rounded-t-3xl md:rounded-3xl md:max-w-md md:w-full shadow-2xl">
                            <ThankYou
                                dateLabel={dateLabel}
                                timeLabel={selectedTime ?? ""}
                                onClose={() => setShowThankYou(false)}
                            />
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

const Row = ({ label, value, underline = false, bold = false }: { label: string; value: string; underline?: boolean; bold?: boolean }) => (
    <div className="flex items-center justify-between py-4">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className={`text-gray-900 text-sm font-medium ${underline ? "underline" : ""} ${bold ? "font-bold" : ""}`}>{value}</span>
    </div>
);

export default Checkout;
