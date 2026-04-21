import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "../UI/button";
import PageHeader from "../UI/PageHeader";
import { specialtyByCategory, professionalImg, professionals, weekDates, ALL_SLOTS } from "./onboardingData";

interface Step4DateTimeProps {
    professional: number | null;
    category: string | null;
    onBack: () => void;
    onSkip: () => void;
    onNext: (d: number, t: string) => void;
}

// Full calendar helpers
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

function getCalendarDays(year: number, month: number) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const cells: { day: number; current: boolean }[] = [];
    for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: daysInPrev - i, current: false });
    for (let i = 1; i <= daysInMonth; i++) cells.push({ day: i, current: true });
    const remaining = 42 - cells.length;
    for (let i = 1; i <= remaining; i++) cells.push({ day: i, current: false });
    return cells;
}

const Step4DateTime = ({ professional, category, onBack, onNext }: Step4DateTimeProps) => {
    // Mobile: week strip state
    const [selectedDateIdx, setSelectedDateIdx] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    // Desktop: full calendar state
    const today = new Date();
    const [calYear, setCalYear] = useState(today.getFullYear());
    const [calMonth, setCalMonth] = useState(today.getMonth());
    const [calDay, setCalDay] = useState<number | null>(null);

    const pro = professionals.find((p) => p.id === professional) ?? professionals[0];
    const specialty = specialtyByCategory[category ?? "nail"] ?? "Specialist";
    const calCells = getCalendarDays(calYear, calMonth);

    const prevMonth = () => {
        if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
        else setCalMonth(m => m - 1);
        setCalDay(null);
    };
    const nextMonth = () => {
        if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
        else setCalMonth(m => m + 1);
        setCalDay(null);
    };

    const mobileReady = selectedDateIdx !== null && selectedTime !== null;
    const desktopReady = calDay !== null && selectedTime !== null;

    const handleBook = () => {
        if (mobileReady) onNext(selectedDateIdx!, selectedTime!);
        else if (desktopReady) {
            // find matching weekDates index or pass day directly
            const idx = weekDates.findIndex(w => w.date === calDay);
            onNext(idx >= 0 ? idx : 0, selectedTime!);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 py-6">
            <PageHeader onBack={onBack} backTo={undefined} right={undefined} />

            {/* ── MOBILE layout ── */}
            <div className="flex flex-col md:hidden">
                {/* Professional */}
                <div className="flex flex-col items-center gap-1 mb-6">
                    <img src={professionalImg} alt={pro.name} className="w-24 h-24 rounded-2xl object-cover" />
                    <h2 className="text-xl font-semibold text-gray-900 mt-1">{pro.name}</h2>
                    <p className="text-sm font-medium text-gray-400">{specialty}</p>
                    <div className="flex items-center gap-1">
                        <Star size={16} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-medium text-gray-700">{pro.rating.toFixed(1)}</span>
                    </div>
                </div>

                <div className="border-t border-gray-100 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-4">Select date & time</h3>

                {/* Week strip */}
                <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-base text-gray-900">Day</span>
                    <span className="text-sm text-gray-500">
                        {selectedDateIdx != null ? weekDates[selectedDateIdx].month : weekDates[0].month} &gt;
                    </span>
                </div>
                <div className="flex gap-3 overflow-x-auto scrollbar-hide mb-6 pb-1">
                    {weekDates.map((d, i) => {
                        const isSel = selectedDateIdx === i;
                        return (
                            <button key={i}
                                onClick={() => { setSelectedDateIdx(i); setSelectedTime(null); }}
                                className={`flex flex-col items-center justify-center min-w-[60px] h-16 rounded-2xl border transition-all ${isSel ? "border-primary bg-primary/10" : "border-gray-200"}`}>
                                <span className={`font-semibold text-base ${isSel ? "text-primary" : "text-gray-800"}`}>{d.date}</span>
                                <span className={`text-xs ${isSel ? "text-primary" : "text-gray-400"}`}>{d.day}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Time slots */}
                <div className="font-semibold text-gray-900 text-base mb-3">Availability</div>
                <div className="grid grid-cols-2 gap-3 mb-6">
                    {ALL_SLOTS.map((slot, i) => {
                        const isSel = selectedTime === slot.time;
                        return (
                            <button key={i}
                                onClick={() => { if (slot.available && selectedDateIdx != null) setSelectedTime(slot.time); }}
                                disabled={!slot.available || selectedDateIdx == null}
                                className={`py-3 rounded-2xl border text-sm font-medium transition-all
                                    ${isSel ? "border-primary bg-primary/10 text-primary"
                                        : slot.available ? "border-gray-200 text-gray-700"
                                            : "border-gray-100 text-gray-300"}`}>
                                {slot.time.replace(" am", "").replace(" pm", "")}
                            </button>
                        );
                    })}
                </div>

                <Button type="button" onClick={handleBook} disabled={!mobileReady}>Book</Button>
            </div>

            {/* ── MD/LG layout ── */}
            <div className="hidden md:flex flex-col items-center gap-6">
                {/* Professional - center */}
                <div className="flex flex-col items-center gap-1">
                    <img src={professionalImg} alt={pro.name} className="w-28 h-28 lg:w-32 lg:h-32 rounded-2xl object-cover" />
                    <h2 className="text-2xl lg:text-3xl font-semibold text-gray-900 mt-1">{pro.name}</h2>
                    <p className="text-base lg:text-lg font-medium text-gray-400">{specialty}</p>
                    <div className="flex items-center gap-1">
                        <Star size={18} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-base lg:text-lg font-medium text-gray-700">{pro.rating.toFixed(1)}</span>
                    </div>
                </div>

                <div className="border-t border-gray-100 w-full" />
                <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900">Select date & time</h3>

                {/* Calendar + Time side by side */}
                <div className="flex gap-6 w-full max-w-3xl lg:max-w-4xl">

                    {/* Left: Full Calendar */}
                    <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        {/* Month nav */}
                        <div className="flex items-center justify-between mb-4">
                            <span className="font-semibold text-base lg:text-lg text-gray-900">
                                {MONTHS[calMonth]} {calYear}
                            </span>
                            <div className="flex gap-2">
                                <button onClick={prevMonth} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100">
                                    <ChevronLeft size={16} />
                                </button>
                                <button onClick={nextMonth} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100">
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                        {/* Day headers */}
                        <div className="grid grid-cols-7 mb-2">
                            {DAYS.map(d => (
                                <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d}</div>
                            ))}
                        </div>
                        {/* Cells */}
                        <div className="grid grid-cols-7 gap-y-1">
                            {calCells.map((cell, i) => {
                                const isSel = cell.current && calDay === cell.day;
                                const isToday = cell.current && cell.day === today.getDate()
                                    && calMonth === today.getMonth() && calYear === today.getFullYear();
                                return (
                                    <button key={i}
                                        onClick={() => { if (cell.current) { setCalDay(cell.day); setSelectedTime(null); } }}
                                        className={`mx-auto w-8 h-8 rounded-full text-sm font-medium transition-all flex items-center justify-center
                                            ${!cell.current ? "text-gray-300 cursor-default"
                                                : isSel ? "bg-primary text-white"
                                                    : isToday ? "border border-primary text-primary"
                                                        : "text-gray-700 hover:bg-gray-100"}`}>
                                        {cell.day}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Time slots */}
                    <div className="w-52 lg:w-60 flex flex-col gap-3">
                        <div className="font-semibold text-base lg:text-lg text-gray-900 mb-1">Available times</div>
                        <div className="grid grid-cols-1 gap-2">
                            {ALL_SLOTS.filter(s => s.available).map((slot, i) => {
                                const isSel = selectedTime === slot.time;
                                return (
                                    <button key={i}
                                        onClick={() => { if (calDay != null) setSelectedTime(slot.time); }}
                                        disabled={calDay == null}
                                        className={`py-3 rounded-xl border text-sm lg:text-base font-medium transition-all
                                            ${isSel ? "border-primary bg-primary/10 text-primary"
                                                : calDay != null ? "border-gray-200 text-gray-700 hover:border-primary"
                                                    : "border-gray-100 text-gray-300 cursor-not-allowed"}`}>
                                        {slot.time.replace(" am", " AM").replace(" pm", " PM")}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Book button - center */}
                <div className="w-full max-w-xs">
                    <Button type="button" onClick={handleBook} disabled={!desktopReady}>Book</Button>
                </div>
            </div>
        </div>
    );
};

export default Step4DateTime;
