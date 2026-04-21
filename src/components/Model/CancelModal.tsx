import { Button } from "../UI/button";

interface CancelModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

const CancelModal = ({ open, onClose, onConfirm }: CancelModalProps) => {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-6">
            <div className="bg-white rounded-3xl px-6 py-8 w-full max-w-sm flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "#E8694A" }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                </div>
                <p className="text-center text-sm lg:text-base font-semibold text-gray-900 leading-snug">
                    Are you sure, you want to{" "}
                    <span className="font-bold" style={{ color: "#E8694A" }}>cancel</span>{" "}
                    this appointment?
                </p>
                <div className="flex items-center gap-4 w-full mt-2">
                    <button onClick={onClose} className="flex-1 py-3 text-center font-semibold text-sm lg:text-base" style={{ color: "#E8694A" }}>
                        No
                    </button>
                    <div className="flex-1">
                        <Button type="button" onClick={onConfirm} className="bg-[#E8694A]">Cancel</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CancelModal;
