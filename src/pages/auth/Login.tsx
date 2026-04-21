import { useNavigate, Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { z } from "zod";
import { useState } from "react";
import { useSendOtpMutation } from "@/store/api/authApi";
import type { FieldConfig } from "@/components/common/FormBuilder";
import { FormBuilder } from "@/components/common/FormBuilder";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/UI/dropdown-menu";
import { useFormContext } from "react-hook-form";
import PageHeader from "@/components/UI/PageHeader";
import countries from "@/data/countries";


const loginSchema = z.object({
    country: z.string().min(1, "Country is required"),
    phone: z.string().min(8, "Invalid phone number").max(15, "Too long"),
});

type LoginForm = z.infer<typeof loginSchema>;

const CountryField = ({ field }: { field: any }) => {
    const selected = countries.find((c) => c.code === field.value) ?? countries[0];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    className="w-full flex items-center gap-3 py-4 border-b border-gray-200 outline-none"
                >
                    <span className="text-2xl">{selected.flag}</span>
                    <span className="flex-1 text-left text-gray-800 font-medium">{selected.name}</span>
                    <ChevronDown size={18} className="text-gray-400" />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-60 overflow-y-auto">
                {countries.map((c) => (
                    <DropdownMenuItem
                        key={c.code}
                        onSelect={() => field.onChange(c.code)}
                        className="flex items-center gap-3 px-4 py-3"
                    >
                        <span className="text-xl">{c.flag}</span>
                        <span className="flex-1 text-gray-700">{c.name}</span>
                        <span className="text-gray-400 text-sm">{c.code}</span>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

const PhoneField = ({ field }: { field: any }) => {
    const { watch } = useFormContext<LoginForm>();
    const countryCode = watch("country");
    const selected = countries.find((c) => c.code === countryCode) ?? countries[0];

    return (
        <div className="flex items-center gap-3 py-4 border-b border-gray-200">
            <span className="text-gray-700 font-medium min-w-10">{selected.code}</span>
            <div className="w-px h-5 bg-gray-300" />
            <input
                {...field}
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="00 0 0000 0000"
                onChange={(e) => field.onChange(e.target.value.replace(/\D/g, ""))}
                className="flex-1 text-sm text-gray-700 placeholder-gray-300 outline-none bg-transparent"
                style={{ userSelect: "text" }}
            />
        </div>
    );
};

const loginFields: FieldConfig<LoginForm>[] = [
    {
        name: "country",
        label: "",
        type: "custom",
        render: (field) => <CountryField field={field} />,
    },
    {
        name: "phone",
        label: "",
        type: "custom",
        render: (field) => <PhoneField field={field} />,
    },
];

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as any)?.from || "/home";
    const [error, setError] = useState<string | null>(null);
    const [sendOtp, { isLoading }] = useSendOtpMutation();

    const onSubmit = async (data: LoginForm) => {
        setError(null);
        try {
            await sendOtp(data.phone).unwrap();
            sessionStorage.setItem("pendingPhone", data.phone);
            sessionStorage.setItem("redirectAfterLogin", from);
            navigate("/enter-code");
        } catch {
            setError("Failed to send OTP. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 py-6">
            <PageHeader backTo="/" />

            <h1 className="text-3xl font-bold text-gray-900 mb-2">Log in</h1>
            <p className="text-sm text-gray-400 mb-8">
                Please confirm your country code and enter your phone number.
            </p>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <FormBuilder<LoginForm>
                fields={loginFields}
                validation={loginSchema}
                defaultValues={{ country: "+91", phone: "" }}
                submitText={isLoading ? "Sending..." : "Continue"}
                onSubmit={onSubmit}
            />

            <p className="text-center text-sm text-gray-400 mt-4">
                Don't have an account?
            </p>
            <Link
                to="/register"
                className="mt-2 w-full py-4 rounded-2xl border border-gray-200 font-semibold text-sm text-primary flex items-center justify-center"
            >
                Register
            </Link>
        </div>
    );
};

export default Login;
