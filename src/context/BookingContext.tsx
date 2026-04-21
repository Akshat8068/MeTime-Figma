import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface BookingState {
    category: string | null;
    service: number | null;
    professional: number | null;
    selectedDate: number | null;
    selectedTime: string | null;
    setCategory: (v: string | null) => void;
    setService: (v: number | null) => void;
    setProfessional: (v: number | null) => void;
    setSelectedDate: (v: number | null) => void;
    setSelectedTime: (v: string | null) => void;
}

const BookingContext = createContext<BookingState | null>(null);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
    const [category, setCategory] = useState<string | null>(null);
    const [service, setService] = useState<number | null>(null);
    const [professional, setProfessional] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    return (
        <BookingContext.Provider value={{
            category, service, professional, selectedDate, selectedTime,
            setCategory, setService, setProfessional, setSelectedDate, setSelectedTime,
        }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const ctx = useContext(BookingContext);
    if (!ctx) throw new Error("useBooking must be used within BookingProvider");
    return ctx;
};
