export interface Booking {
    id: string;
    salonName: string;
    professional: string;
    distance: string;
    services: string;
    date: string;
    price: string;
}

export const pastBookings: Booking[] = [
    {
        id: "1",
        salonName: "Luna's Salon",
        professional: "Paty Sinclair",
        distance: "5.0 Kms",
        services: "Basic Manicure 1x",
        date: "8 Mar 2022",
        price: "$30",
    },
    {
        id: "2",
        salonName: "The Gallery Salon",
        professional: "Anna Smith",
        distance: "5.0 Kms",
        services: "Basic Manicure 1x + Basic Pedicure 1x",
        date: "12 May 2022",
        price: "$65",
    },
    {
        id: "3",
        salonName: "The Gallery Salon",
        professional: "Anna Smith",
        distance: "5.0 Kms",
        services: "Acrylic Extensions 1x + Gel Manicure 1x",
        date: "8 Sep 2023",
        price: "$150",
    },
];

export const upcomingBookings: Booking[] = [
    {
        id: "4",
        salonName: "Glow Studio",
        professional: "Sara Lee",
        distance: "2.3 Kms",
        services: "Hair Color 1x + Blowout 1x",
        date: "25 Apr 2026",
        price: "$120",
    },
    {
        id: "5",
        salonName: "Luxe Nails",
        professional: "Mia Chen",
        distance: "3.8 Kms",
        services: "Gel Manicure 1x",
        date: "30 Apr 2026",
        price: "$45",
    },
];
