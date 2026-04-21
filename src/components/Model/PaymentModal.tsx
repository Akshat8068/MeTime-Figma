import { useState, useEffect } from "react";
import { X, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface PaymentMethod {
    id: string;
    label: string;
    icon: string;
    removable: boolean;
    isAdd?: boolean;
}

interface PaymentModalProps {
    open: boolean;
    onClose: () => void;
    onSelect: (method: PaymentMethod) => void;
}

const basePaymentMethods: PaymentMethod[] = [
    { id: "apple", label: "Apple Pay", icon: "🍎", removable: false },
    { id: "paypal", label: "PayPal", icon: "🅿️", removable: false },
    { id: "cash", label: "Cash", icon: "💵", removable: false },
];

const PaymentModal = ({ open, onClose, onSelect }: PaymentModalProps) => {
    const navigate = useNavigate();
    const [savedCard, setSavedCard] = useState<PaymentMethod | null>({
        id: "card", label: "7236 xxxx xxxx 2345", icon: "💳", removable: true,
    });

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    const allMethods: PaymentMethod[] = [
        ...basePaymentMethods,
        savedCard
            ? savedCard
            : { id: "add_card", label: "Add Card", icon: "➕", removable: false, isAdd: true },
    ];

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                onClick={onClose}
            />
            {/* Mobile: bottom sheet | md+: centered modal */}
            <div className={`
                fixed z-50 bg-white transition-all duration-300
                bottom-0 left-0 right-0 rounded-t-3xl max-w-md mx-auto
                md:bottom-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2
                md:rounded-3xl md:w-full md:max-w-md md:shadow-2xl
                ${open ? "translate-y-0 opacity-100" : "translate-y-full md:translate-y-[-50%] opacity-0 pointer-events-none"}
            `}>
                <div className="flex items-center gap-4 px-6 pt-6 pb-4 border-b border-gray-100">
                    <button onClick={onClose} className="text-gray-800"><X size={24} /></button>
                    <h2 className="text-base lg:text-lg font-semibold text-gray-900">Add payment method</h2>
                </div>

                <div className="px-6 py-4 flex flex-col gap-1">
                    {allMethods.map((method) => (
                        <div key={method.id} className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
                            <span className="text-2xl w-10 text-center flex-shrink-0">{method.icon}</span>
                            <span
                                className="flex-1 font-semibold text-gray-900 text-sm lg:text-base cursor-pointer"
                                onClick={() => {
                                    if (method.isAdd) { onClose(); navigate("/add-new-card"); return; }
                                    onSelect(method);
                                    onClose();
                                }}
                            >
                                {method.label}
                            </span>
                            {method.removable ? (
                                <button className="text-primary font-semibold text-sm lg:text-base" onClick={() => setSavedCard(null)}>
                                    Remove
                                </button>
                            ) : (
                                <ChevronRight size={18} className="text-gray-400" />
                            )}
                        </div>
                    ))}
                </div>
                <div className="h-6" />
            </div>
        </>
    );
};

export default PaymentModal;
