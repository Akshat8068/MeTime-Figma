import nailMain from "../../assets/onBoarding/nail/main.png";
import hairMain from "../../assets/onBoarding/hair/main.png";
import massageMain from "../../assets/onBoarding/massage/main.png";
import eyeMain from "../../assets/onBoarding/eye/main.png";
import professionalImg from "../../assets/onBoarding/nail/professional/profesional.png";

export { professionalImg };

export interface Category {
    id: string;
    name: string;
    img: string;
    subtitle?: string;
}

export interface Service {
    id: number;
    name: string;
    price: number;
}

export interface Professional {
    id: number;
    name: string;
    rating: number;
}

export interface TimeSlot {
    time: string;
    available: boolean;
}

export interface WeekDate {
    date: number;
    day: string;
    month: string;
}

export const categories: Category[] = [
    { id: "nail", name: "Nail", img: nailMain, subtitle: "Artistry & Care" },
    { id: "eyebrow", name: "Eyebrows", img: eyeMain, subtitle: "Precision Shaping" },
    { id: "massage", name: "Massage", img: massageMain, subtitle: "Deep Restoration" },
    { id: "hair", name: "Hair", img: hairMain, subtitle: "Styling & Therapy" },
];

export const servicesByCategory: Record<string, Service[]> = {
    nail: [
        { id: 1, name: "Basic Manicure", price: 30 },
        { id: 2, name: "Basic Pedicure", price: 35 },
        { id: 3, name: "Gel Manicure", price: 50 },
        { id: 4, name: "Gel Pedicure", price: 55 },
        { id: 5, name: "Acrylic Extensions", price: 100 },
    ],
    hair: [
        { id: 1, name: "Haircut", price: 40 },
        { id: 2, name: "Hair Coloring", price: 120 },
        { id: 3, name: "Blow Dry", price: 30 },
        { id: 4, name: "Keratin", price: 180 },
        { id: 5, name: "Hair Spa", price: 60 },
    ],
    massage: [
        { id: 1, name: "Swedish Massage", price: 60 },
        { id: 2, name: "Deep Tissue", price: 80 },
        { id: 3, name: "Hot Stone", price: 90 },
        { id: 4, name: "Aromatherapy", price: 70 },
        { id: 5, name: "Sports Massage", price: 75 },
    ],
    eyebrow: [
        { id: 1, name: "Eyebrow Shaping", price: 20 },
        { id: 2, name: "Eyebrow Tinting", price: 25 },
        { id: 3, name: "Microblading", price: 150 },
        { id: 4, name: "Eyebrow Lamination", price: 60 },
        { id: 5, name: "Wax & Thread", price: 18 },
    ],
};

export const specialtyByCategory: Record<string, string> = {
    nail: "Nail designer",
    hair: "Hair stylist",
    massage: "Massage therapist",
    eyebrow: "Eyebrow specialist",
};

export const professionals: Professional[] = [
    { id: 1, name: "Anna Smith", rating: 5.0 },
    { id: 2, name: "Jordan Mcmiller", rating: 4.9 },
    { id: 3, name: "Paty Sinclair", rating: 4.9 },
];

const DAYS_LABEL = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_LABEL = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

export const generateWeek = (): WeekDate[] => {
    const today = new Date();
    const sunday = new Date(today);
    sunday.setDate(today.getDate() - today.getDay());
    return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(sunday);
        d.setDate(sunday.getDate() + i);
        return { date: d.getDate(), day: DAYS_LABEL[d.getDay()], month: MONTHS_LABEL[d.getMonth()] };
    });
};

export const weekDates: WeekDate[] = generateWeek();

export const ALL_SLOTS: TimeSlot[] = [
    { time: "10:00 am", available: false },
    { time: "11:00 am", available: true },
    { time: "01:30 pm", available: true },
    { time: "03:00 pm", available: true },
    { time: "07:00 pm", available: true },
    { time: "05:00 pm", available: false },
];
