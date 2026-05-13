import { useNavigate, Link } from 'react-router-dom'
import { Scale } from 'lucide-react'
import { LoginForm } from '@/components/auth/LoginForm'

export default function Login() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#0D1B2E] flex">
      {/* Left panel — hero */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#162440] border-r border-[#1E3A5F] p-12">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
            <Scale className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-[#F1F5F9]">LegalAI</span>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-[#F1F5F9] leading-tight">
              AI-Powered Legal<br />Contract Platform
            </h1>
            <p className="text-[#94A3B8] text-lg">
              Draft, analyze, and manage contracts at the speed of AI.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { title: 'Generate contracts in seconds', desc: 'Describe your deal and get a professional contract instantly.' },
              { title: 'AI-powered risk analysis', desc: 'Identify issues and get actionable recommendations.' },
              { title: 'Collaborate in real time', desc: 'Invite your team, add comments, track changes together.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <div className="mt-0.5 h-5 w-5 rounded-full bg-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                  <div className="h-2 w-2 rounded-full bg-[#2563EB]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F1F5F9]">{item.title}</p>
                  <p className="text-sm text-[#94A3B8]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 border-t border-[#1E3A5F] pt-6">
          <div className="flex -space-x-2">
            {['AC', 'MK', 'JL', 'SR'].map((init, i) => (
              <div
                key={i}
                className="h-8 w-8 rounded-full bg-[#2563EB]/20 border-2 border-[#162440] flex items-center justify-center text-xs font-semibold text-[#2563EB]"
              >
                {init}
              </div>
            ))}
          </div>
          <p className="text-sm text-[#94A3B8]">
            Trusted by <span className="text-[#F1F5F9] font-medium">2,400+</span> legal professionals
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3">
            <div className="h-9 w-9 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
              <Scale className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#F1F5F9]">LegalAI</span>
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[#F1F5F9]">Welcome back</h2>
            <p className="text-[#94A3B8]">Sign in to your account to continue</p>
          </div>

          <LoginForm onSuccess={() => navigate('/dashboard')} />

          <p className="text-center text-sm text-[#94A3B8]">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#2563EB] hover:underline font-medium">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
