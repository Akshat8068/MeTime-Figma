import { Clock } from "lucide-react";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";

interface ServiceCardProps {
    name: string;
    time: number;
    price: number;
    img: string;
}

const ServiceCard = ({ name, time, price, img }: ServiceCardProps) => (
    <Card className="rounded-2xl overflow-hidden border border-gray-100 shadow-none">
        <div className="relative h-32 lg:h-40">
            <img src={img} alt={name} className="w-full h-full object-contain" />
        </div>
        <CardContent className="p-3 bg-white">
            <CardTitle className="font-semibold text-gray-900 text-sm lg:text-base">{name}</CardTitle>
            <CardDescription className="flex items-center gap-1 text-gray-400 text-xs lg:text-sm mt-1">
                <Clock size={12} />
                <span>{time} mins</span>
            </CardDescription>
            <p className="font-bold text-gray-900 mt-2 text-sm lg:text-base">${price}</p>
        </CardContent>
    </Card>
);

export default ServiceCard;
