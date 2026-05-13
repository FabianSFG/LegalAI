import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/components/ui/toast'

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type FormData = z.infer<typeof schema>

interface LoginFormProps {
  onSuccess: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login, googleSignIn, sendMagicLink } = useAuth()
  const { addToast } = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [magicLinkSent, setMagicLinkSent] = useState(false)

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    try {
      await login(data.email, data.password)
      addToast('Welcome back!', 'success')
      onSuccess()
    } catch {
      addToast('Invalid credentials. Please try again.', 'error')
    }
  }

  const handleGoogle = async () => {
    try {
      await googleSignIn()
    } catch {
      addToast('Google sign-in failed. Please try again.', 'error')
    }
  }

  const handleMagicLink = async () => {
    const email = getValues('email')
    if (!email) {
      addToast('Please enter your email address first.', 'warning')
      return
    }
    try {
      await sendMagicLink(email)
      setMagicLinkSent(true)
      addToast('Magic link sent! Check your email.', 'success')
    } catch {
      addToast('Failed to send magic link.', 'error')
    }
  }

  if (magicLinkSent) {
    return (
      <div className="text-center space-y-3">
        <div className="h-12 w-12 rounded-full bg-[#10B981]/20 flex items-center justify-center mx-auto">
          <Mail className="h-6 w-6 text-[#10B981]" />
        </div>
        <h3 className="text-base font-semibold text-[#F1F5F9]">Check your inbox</h3>
        <p className="text-sm text-[#94A3B8]">
          We sent a magic link to your email. Click it to sign in instantly.
        </p>
        <button
          onClick={() => setMagicLinkSent(false)}
          className="text-sm text-[#2563EB] hover:underline"
        >
          Back to sign in
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Work Email"
        type="email"
        placeholder="you@yourfirm.com"
        error={errors.email?.message}
        {...register('email')}
      />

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
          {...register('password')}
        />
        <div className="flex justify-end mt-1">
          <button type="button" className="text-xs text-[#2563EB] hover:underline">
            Forgot password?
          </button>
        </div>
      </div>

      <Button type="submit" className="w-full" loading={isSubmitting}>
        Sign In
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#1E3A5F]" />
        </div>
        <div className="relative flex justify-center text-xs text-[#94A3B8]">
          <span className="bg-[#0D1B2E] px-3">or continue with</span>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full gap-3"
        onClick={handleGoogle}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Continue with Google
      </Button>

      <div className="text-center">
        <button
          type="button"
          onClick={handleMagicLink}
          className="text-sm text-[#94A3B8] hover:text-[#2563EB] transition-colors"
        >
          Send me a magic link instead
        </button>
      </div>
    </form>
  )
}
