import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { z } from "zod";
import PageHeader from "@/components/ui/PageHeader";
import { FormBuilder } from "@/components/common/FormBuilder";
import { mockAuthService } from "@/utils/mockAuth";
import { login } from "@/store/slices/authSlice";

const DIGITS = 5;
const fmt = (s: number) => String(s).padStart(2, "0");

const schema = z.object({
    otp: z.string().length(DIGITS, "Please enter all 5 digits"),
});

type OtpForm = z.infer<typeof schema>;

const EnterCode = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [timer, setTimer] = useState(20);
    const [code, setCode] = useState(Array(DIGITS).fill(""));
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    const phone = sessionStorage.getItem("pendingPhone") ?? "";

    useEffect(() => {
        if (timer <= 0) return;
        const t = setTimeout(() => setTimer((p) => p - 1), 1000);
        return () => clearTimeout(t);
    }, [timer]);

    const handleChange = (val: string, i: number, onChange: (v: string) => void) => {
        if (!/^\d?$/.test(val)) return;
        const next = [...code];
        next[i] = val;
        setCode(next);
        onChange(next.join(""));
        if (val && i < DIGITS - 1) inputs.current[i + 1]?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
        if (e.key === "Backspace" && !code[i] && i > 0) {
            inputs.current[i - 1]?.focus();
        }
    };

    const handleResend = async () => {
        try {
            await mockAuthService.sendOtp(phone);
            setTimer(20);
            setCode(Array(DIGITS).fill(""));
            setError(null);
        } catch {
            setError("Failed to resend OTP");
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 py-6">
            <PageHeader backTo="/login" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Enter code</h1>
            <p className="text-sm text-gray-400 mb-8">
                We've sent an SMS with an activation code to your phone{" "}
                <span className="text-gray-800 font-medium">{phone || "your number"}</span>
            </p>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <FormBuilder<OtpForm>
                fields={[
                    {
                        name: "otp",
                        label: "",
                        type: "custom",
                        render: (field) => (
                            <div className="flex gap-3">
                                {code.map((digit, i) => (
                                    <input
                                        key={i}
                                        ref={(el) => { inputs.current[i] = el; }}
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleChange(e.target.value, i, field.onChange)}
                                        onKeyDown={(e) => handleKeyDown(e, i)}
                                        className="w-full aspect-square text-center text-xl font-semibold rounded-2xl border outline-none transition-colors"
                                        style={{
                                            borderColor:
                                                i === code.findIndex((d) => d === "") ? "#FDCCC5" : "#e5e7eb",
                                        }}
                                    />
                                ))}
                            </div>
                        ),
                    },
                ]}
                defaultValues={{ otp: "" }}
                validation={schema}
                submitText={loading ? "Verifying..." : "Continue"}
                onSubmit={async (data) => {
                    setError(null);
                    setLoading(true);
                    try {
                        const res = await mockAuthService.verifyOtp(phone, data.otp);
                        dispatch(login(res.data));
                        sessionStorage.removeItem("pendingPhone");
                        const redirectTo = sessionStorage.getItem("redirectAfterLogin") || "/home";
                        sessionStorage.removeItem("redirectAfterLogin");
                        navigate(redirectTo);
                    } catch (err: unknown) {
                        const e = err as { response?: { data?: { message?: string } } };
                        setError(e?.response?.data?.message ?? "Invalid OTP");
                    } finally {
                        setLoading(false);
                    }
                }}
            />

            <p className="text-center text-sm text-gray-400 mt-4">
                Send code again{" "}
                {timer > 0 ? (
                    <span className="text-gray-600 font-medium">00:{fmt(timer)}</span>
                ) : (
                    <button type="button" onClick={handleResend} className="text-primary font-medium">
                        Resend
                    </button>
                )}
            </p>
        </div>
    );
};

export default EnterCode;
