import { Link } from "react-router-dom";
import { Button } from "../ui/button";

interface AuthModalProps {
    open: boolean;
    onClose: () => void;
    from?: string;
}

const AuthModal = ({ open, onClose, from }: AuthModalProps) => {
    if (!open) return null;

    return (
        <>
            <div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={onClose}
            />

            {/* Mobile: bottom sheet */}
            <div className="
                fixed z-50 bg-white px-8 py-10 flex flex-col items-center gap-6
                bottom-0 left-0 right-0 rounded-t-3xl max-w-md mx-auto
                lg:hidden
            ">
                <ModalContent from={from} />
            </div>

            {/* lg+: centered modal */}
            <div className="
                hidden lg:flex
                fixed z-50 bg-white px-8 py-10 flex-col items-center gap-6
                top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                rounded-3xl w-full max-w-md shadow-2xl
            ">
                <ModalContent from={from} />
            </div>
        </>
    );
};

interface ModalContentProps {
    from?: string;
}

const ModalContent = ({ from }: ModalContentProps) => (
    <>
        <h2 className="text-3xl font-bold text-black text-center">Hey there!</h2>
        <p className="text-gray-400 text-sm lg:text-base font-medium text-center leading-relaxed">
            Before schedule, please enter your account or create one!
        </p>
        <Link to="/login" state={{ from }} className="w-full">
            <Button type="button" className="w-full">Log In</Button>
        </Link>
        <Link to="/register" state={{ from }} className="text-primary text-sm lg:text-base font-bold">
            Create Account
        </Link>
    </>
);

export default AuthModal;
