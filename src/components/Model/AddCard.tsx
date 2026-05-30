import { useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { Button } from "../ui/button";

const cardTypes = [
    {
        id: "mastercard", label: "Mastercard",
        icon: () => (
            <div className="w-8 h-5 bg-black rounded flex items-center justify-center">
                <div className="flex"><div className="w-4 h-4 rounded-full bg-red-500 opacity-90" /><div className="w-4 h-4 rounded-full bg-yellow-400 opacity-90 -ml-2" /></div>
            </div>
        ),
    },
    {
        id: "visa", label: "Visa",
        icon: () => (
            <div className="w-8 h-5 bg-blue-700 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold italic">VISA</span>
            </div>
        ),
    },
    {
        id: "amex", label: "Amex",
        icon: () => (
            <div className="w-8 h-5 bg-blue-500 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">AMEX</span>
            </div>
        ),
    },
];

export interface CardData {
    name: string;
    number: string;
    cardTypeId: string;
    cardTypeLabel: string;
}

interface AddCardProps {
    onBack: () => void;
    onAdd: (card: CardData) => void;
}

const AddCard = ({ onBack, onAdd }: AddCardProps) => {
    const [name, setName] = useState("");
    const [number, setNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [cardType, setCardType] = useState(cardTypes[0]);
    const [dropOpen, setDropOpen] = useState(false);

    const formatNumber = (val: string) => {
        const digits = val.replace(/\D/g, "").slice(0, 16);
        return digits.replace(/(.{4})/g, "$1 ").trim();
    };

    const formatExpiry = (val: string) => {
        const digits = val.replace(/\D/g, "").slice(0, 4);
        if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
        return digits;
    };

    const canAdd = name && number.replace(/\s/g, "").length === 16 && expiry.length === 5 && cvv.length >= 3;

    return (
        <div className="min-h-screen bg-white flex flex-col w-full px-6 py-6">
            <div className="flex items-center justify-center relative mb-8">
                <button onClick={onBack} className="absolute left-0 text-gray-800"><ArrowLeft size={22} /></button>
                <span className="text-xl font-bold text-gray-900">MeTime</span>
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">Add Card</h1>

            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <label className="text-sm lg:text-base text-gray-400">Cardholder name</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jannet Klein"
                        className="border border-gray-200 rounded-xl px-4 py-3 text-sm lg:text-base outline-none focus:border-primary"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm lg:text-base text-gray-400">Card number</label>
                    <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 gap-2 focus-within:border-primary">
                        <input
                            value={number}
                            onChange={(e) => setNumber(formatNumber(e.target.value))}
                            placeholder="7236 xxxx xxxx 2345"
                            inputMode="numeric"
                            className="flex-1 text-sm lg:text-base outline-none bg-transparent"
                        />
                        <div className="relative flex-shrink-0">
                            <button type="button" onClick={() => setDropOpen(!dropOpen)} className="flex items-center gap-1">
                                <cardType.icon />
                                <ChevronDown size={12} className="text-gray-400" />
                            </button>
                            {dropOpen && (
                                <div className="absolute right-0 top-8 z-50 bg-white border border-gray-200 rounded-xl shadow-lg w-36">
                                    {cardTypes.map((ct) => (
                                        <button key={ct.id} type="button"
                                            onClick={() => { setCardType(ct); setDropOpen(false); }}
                                            className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-gray-50">
                                            <ct.icon />
                                            <span className="text-gray-700 text-sm">{ct.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-sm lg:text-base text-gray-400">Exp. Date</label>
                        <input
                            value={expiry}
                            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                            placeholder="MM/YY"
                            inputMode="numeric"
                            className="border border-gray-200 rounded-xl px-4 py-3 text-sm lg:text-base outline-none focus:border-primary"
                        />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                        <label className="text-sm lg:text-base text-gray-400">CVV</label>
                        <input
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                            placeholder="123"
                            inputMode="numeric"
                            type="password"
                            className="border border-gray-200 rounded-xl px-4 py-3 text-sm lg:text-base outline-none focus:border-primary"
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1" />
            <Button type="button" onClick={() => canAdd && onAdd({ name, number, cardTypeId: cardType.id, cardTypeLabel: cardType.label })} disabled={!canAdd} className="mt-8">
                Add Card
            </Button>
        </div>
    );
};

export default AddCard;
