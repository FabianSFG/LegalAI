import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Scale, CheckCircle } from 'lucide-react'
import { SignupForm } from '@/components/auth/SignupForm'

export default function Signup() {
  const navigate = useNavigate()
  const [emailSent, setEmailSent] = useState(false)

  const handleSuccess = () => {
    // In demo mode, go directly to onboarding
    navigate('/onboarding')
  }

  if (emailSent) {
    return (
      <div className="min-h-screen bg-[#0D1B2E] flex items-center justify-center p-8">
        <div className="w-full max-w-md text-center space-y-6">
          <div className="h-16 w-16 rounded-full bg-[#10B981]/20 flex items-center justify-center mx-auto">
            <CheckCircle className="h-8 w-8 text-[#10B981]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#F1F5F9]">Check your email</h2>
            <p className="text-[#94A3B8]">
              We've sent a confirmation link to your email. Click it to activate your account and get started.
            </p>
          </div>
          <div className="text-center text-sm text-[#94A3B8]">
            Already confirmed?{' '}
            <Link to="/login" className="text-[#2563EB] hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0D1B2E] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-2/5 bg-[#162440] border-r border-[#1E3A5F] p-12">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
            <Scale className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-[#F1F5F9]">LegalAI</span>
        </div>

        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-[#F1F5F9] leading-tight">
            Start drafting smarter contracts today
          </h1>

          <div className="space-y-3">
            {[
              'Free 14-day trial — no credit card needed',
              'Unlimited AI contract generation',
              'Risk analysis on every document',
              'Team collaboration included',
              'SOC 2 Type II certified security',
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-[#10B981] flex-shrink-0" />
                <span className="text-sm text-[#94A3B8]">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#1E3A5F] pt-6">
          <blockquote className="text-sm text-[#94A3B8] italic">
            "LegalAI has transformed how we handle contracts. What used to take days now takes minutes."
          </blockquote>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-[#2563EB]/20 flex items-center justify-center text-xs font-semibold text-[#2563EB]">
              MK
            </div>
            <div>
              <p className="text-xs font-medium text-[#F1F5F9]">Maya Kim</p>
              <p className="text-xs text-[#94A3B8]">Partner, Apex Legal Group</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-lg space-y-8 py-8">
          <div className="lg:hidden flex items-center justify-center gap-3">
            <div className="h-9 w-9 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
              <Scale className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#F1F5F9]">LegalAI</span>
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[#F1F5F9]">Create your account</h2>
            <p className="text-[#94A3B8]">Get started with a 14-day free trial</p>
          </div>

          <SignupForm onSuccess={handleSuccess} />

          <p className="text-center text-sm text-[#94A3B8]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#2563EB] hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
