import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useDispatch } from 'react-redux'
import { ChevronDown } from 'lucide-react'
import { useRegisterMutation } from '@/store/api/authApi'
import { login } from '@/store/slices/authSlice'
import { FormBuilder, type FieldConfig } from '@/components/common/FormBuilder'
import { Input } from '@/components/ui/input'
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import { useFormContext } from 'react-hook-form'
import PageHeader from '@/components/ui/PageHeader'
import countries from '@/data/countries'


const registerSchema = z.object({
    name: z.string().min(2, 'Full name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email'),
    password: z
        .string()
        .min(6, 'Password must be at least 6 characters')
        .max(8, 'Password must be at most 8 characters')
        .regex(/(?=.*[a-zA-Z])(?=.*\d)/, 'Password must include letters and numbers'),
    countryCode: z.string().min(1, 'Country code is required'),
    phone: z.string().min(8, 'Invalid phone number').max(15, 'Too long'),
})

type RegisterFormData = z.infer<typeof registerSchema>

const PhoneField = ({ field }: { field: any }) => {
    const { watch, setValue } = useFormContext<RegisterFormData>()
    const countryCode = watch('countryCode')
    const selected = countries.find(c => c.code === countryCode) ?? countries[0]

    return (
        <div className="flex gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button
                        type="button"
                        className="flex items-center gap-1 border border-gray-200 rounded-xl px-3 py-3 text-sm font-medium min-w-20 outline-none"
                    >
                        <span>{selected.code}</span>
                        <ChevronDown size={14} className="text-gray-500" />
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-44 max-h-52 overflow-y-auto">
                    {countries.map(c => (
                        <DropdownMenuItem
                            key={c.code}
                            onSelect={() => setValue('countryCode', c.code)}
                            className="flex items-center gap-2 px-3 py-2"
                        >
                            <span>{c.flag}</span>
                            <span className="text-gray-500 w-10">{c.code}</span>
                            <span className="text-gray-700">{c.name}</span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <Input
                {...field}
                type="tel"
                inputMode="numeric"
                placeholder="Enter phone number"
                onChange={e => field.onChange(e.target.value.replace(/\D/g, ''))}
                className="flex-1"
            />
        </div>
    )
}

const fields: FieldConfig<RegisterFormData>[] = [
    {
        name: 'name',
        label: 'Full Name',
        type: 'text',
        placeholder: 'John Doe',
        required: true,
    },
    {
        name: 'email',
        label: 'Email',
        type: 'email',
        placeholder: 'you@example.com',
        required: true,
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: '••••••••',
        required: true,
    },
    {
        name: 'phone',
        label: 'Phone Number',
        type: 'custom',
        required: true,
        render: field => <PhoneField field={field} />,
    },
    {
        name: 'countryCode',
        label: '',
        type: 'custom',
        render: () => null,
        className: 'hidden',
    },
]

const Register = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [error, setError] = useState<string | null>(null)
    const [registerMutation, { isLoading }] = useRegisterMutation()

    const onSubmit = async (data: RegisterFormData) => {
        setError(null)
        try {
            const result = await registerMutation({
                name: data.name,
                email: data.email,
                password: data.password,
                phone: `${data.countryCode}${data.phone}`,
            }).unwrap()
            dispatch(login(result.data))
            navigate('/home')
        } catch {
            setError('Registration failed. Please try again.')
        }
    }

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 py-6">
            <PageHeader backTo="/" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Create account</h1>
                <p className="text-sm text-gray-500 mt-1">Fill in the details to get started</p>
            </div>

            <FormBuilder<RegisterFormData>
                fields={fields}
                validation={registerSchema}
                defaultValues={{ countryCode: '+91', hasReferral: false } as any}
                onSubmit={onSubmit}
                submitText="Register"
                loading={isLoading}
            />

            {error && <p className="text-xs text-red-500 mt-2">{error}</p>}

            <p className="text-sm text-center text-gray-500 mt-4">
                Already have an account?{' '}
                <Link to="/login" className="text-primary underline font-medium">
                    Login
                </Link>
            </p>
        </div>
    )
}

export default Register
