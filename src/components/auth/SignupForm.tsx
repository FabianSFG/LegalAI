import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/components/ui/toast'

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
  firmName: z.string().min(2, 'Firm name is required'),
  role: z.enum(['partner', 'associate', 'paralegal', 'in-house', 'other']),
  terms: z.boolean().refine((v) => v, 'You must accept the terms'),
})

type FormData = z.infer<typeof schema>

interface SignupFormProps {
  onSuccess: () => void
}

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^a-zA-Z0-9]/.test(password)) score++

  if (score <= 1) return { score, label: 'Weak', color: '#EF4444' }
  if (score <= 2) return { score, label: 'Fair', color: '#F59E0B' }
  if (score <= 3) return { score, label: 'Good', color: '#2563EB' }
  return { score, label: 'Strong', color: '#10B981' }
}

export function SignupForm({ onSuccess }: SignupFormProps) {
  const { signup, googleSignIn } = useAuth()
  const { addToast } = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const strength = getPasswordStrength(password)

  const onSubmit = async (data: FormData) => {
    try {
      await signup(data.email, data.password, data.fullName, data.firmName, data.role)
      addToast('Account created successfully!', 'success')
      onSuccess()
    } catch {
      addToast('Signup failed. Please try again.', 'error')
    }
  }

  const handleGoogle = async () => {
    try {
      await googleSignIn()
    } catch {
      addToast('Google sign-in failed.', 'error')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Full Name"
          placeholder="Alex Chen"
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <Input
          label="Work Email"
          type="email"
          placeholder="alex@firm.com"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div>
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          error={errors.password?.message}
          rightIcon={
            <button type="button" onClick={() => setShowPassword((s) => !s)}>
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
          {...register('password', {
            onChange: (e) => setPassword(e.target.value),
          })}
        />
        {password && (
          <div className="mt-2 space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-1 flex-1 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i <= strength.score ? strength.color : '#1E3A5F',
                  }}
                />
              ))}
            </div>
            <p className="text-xs" style={{ color: strength.color }}>
              {strength.label} password
            </p>
          </div>
        )}
      </div>

      <Input
        label="Firm / Organization Name"
        placeholder="Lex & Partners LLP"
        error={errors.firmName?.message}
        {...register('firmName')}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-[#F1F5F9]">Your Role</label>
        <select
          className="flex h-10 w-full rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] px-3 py-2 text-sm text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] transition-all"
          {...register('role')}
        >
          <option value="partner">Partner</option>
          <option value="associate">Associate</option>
          <option value="paralegal">Paralegal</option>
          <option value="in-house">In-house Counsel</option>
          <option value="other">Other</option>
        </select>
        {errors.role && <p className="text-xs text-[#EF4444]">{errors.role.message}</p>}
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-[#1E3A5F] bg-[#0D1B2E] accent-[#2563EB]"
          {...register('terms')}
        />
        <span className="text-sm text-[#94A3B8]">
          I agree to the{' '}
          <a href="#" className="text-[#2563EB] hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-[#2563EB] hover:underline">
            Privacy Policy
          </a>
        </span>
      </label>
      {errors.terms && <p className="text-xs text-[#EF4444] -mt-2">{errors.terms.message}</p>}

      <Button type="submit" className="w-full" loading={isSubmitting}>
        Create Account
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#1E3A5F]" />
        </div>
        <div className="relative flex justify-center text-xs text-[#94A3B8]">
          <span className="bg-[#0D1B2E] px-3">or</span>
        </div>
      </div>

      <Button type="button" variant="outline" className="w-full gap-3" onClick={handleGoogle}>
        <svg className="h-4 w-4" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Sign up with Google
      </Button>
    </form>
  )
}
