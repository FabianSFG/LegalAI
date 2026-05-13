import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Scale, Check, Plus, Trash2, Wand2, Upload, BookOpen, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

const PRACTICE_AREAS = [
  'Corporate Law', 'M&A', 'Employment', 'Intellectual Property',
  'Real Estate', 'Litigation', 'Tax', 'Privacy & Data', 'Finance', 'Compliance'
]

const JURISDICTIONS = [
  { id: 'nsw', label: 'New South Wales', flag: '🏙️' },
  { id: 'vic', label: 'Victoria', flag: '🌆' },
  { id: 'qld', label: 'Queensland', flag: '☀️' },
  { id: 'wa', label: 'Western Australia', flag: '🌊' },
  { id: 'sa', label: 'South Australia', flag: '🍷' },
  { id: 'tas', label: 'Tasmania', flag: '🏔️' },
  { id: 'act', label: 'Australian Capital Territory', flag: '🏛️' },
  { id: 'nt', label: 'Northern Territory', flag: '🦘' },
  { id: 'fed', label: 'Federal (Commonwealth)', flag: '🇦🇺' },
]

const FIRM_SIZES = ['Solo practitioner', '2-10 attorneys', '11-50 attorneys', '51-200 attorneys', '200+ attorneys']

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const totalSteps = 4

  // Step 1 state
  const [firmName, setFirmName] = useState('')
  const [firmSize, setFirmSize] = useState('')
  const [selectedAreas, setSelectedAreas] = useState<string[]>([])

  // Step 2 state
  const [selectedJurisdictions, setSelectedJurisdictions] = useState<string[]>([])

  // Step 3 state
  const [inviteEmails, setInviteEmails] = useState<string[]>([''])

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    )
  }

  const toggleJurisdiction = (id: string) => {
    setSelectedJurisdictions((prev) =>
      prev.includes(id) ? prev.filter((j) => j !== id) : [...prev, id]
    )
  }

  const addEmail = () => setInviteEmails((prev) => [...prev, ''])
  const removeEmail = (i: number) => setInviteEmails((prev) => prev.filter((_, idx) => idx !== i))
  const updateEmail = (i: number, val: string) =>
    setInviteEmails((prev) => prev.map((e, idx) => (idx === i ? val : e)))

  const handleNext = () => {
    if (step < totalSteps) setStep((s) => s + 1)
    else navigate('/dashboard')
  }

  const handleSkip = () => {
    if (step < totalSteps) setStep((s) => s + 1)
    else navigate('/dashboard')
  }

  const stepLabels = ['Firm Profile', 'Jurisdictions', 'Invite Team', 'Quick Start']

  return (
    <div className="min-h-screen bg-[#0D1B2E] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
            <Scale className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold text-[#F1F5F9]">LegalAI</span>
        </div>

        {/* Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#94A3B8]">Step {step} of {totalSteps}</p>
            <p className="text-sm font-medium text-[#F1F5F9]">{stepLabels[step - 1]}</p>
          </div>
          <Progress value={(step / totalSteps) * 100} />
          <div className="flex gap-2">
            {stepLabels.map((label, i) => (
              <div key={label} className="flex items-center gap-1 flex-1">
                <div
                  className={cn(
                    'h-2 w-2 rounded-full flex-shrink-0',
                    i + 1 < step ? 'bg-[#10B981]' : i + 1 === step ? 'bg-[#2563EB]' : 'bg-[#1E3A5F]'
                  )}
                />
                <span className={cn('text-xs truncate', i + 1 === step ? 'text-[#F1F5F9]' : 'text-[#94A3B8]')}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="bg-[#162440] rounded-[12px] border border-[#1E3A5F] p-8 space-y-6">

          {step === 1 && (
            <>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#F1F5F9]">Tell us about your firm</h2>
                <p className="text-sm text-[#94A3B8]">Help us tailor LegalAI to your practice.</p>
              </div>

              <Input
                label="Firm / Organization Name"
                placeholder="Lex & Partners LLP"
                value={firmName}
                onChange={(e) => setFirmName(e.target.value)}
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#F1F5F9]">Firm Size</label>
                <div className="grid grid-cols-1 gap-2">
                  {FIRM_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setFirmSize(size)}
                      className={cn(
                        'flex items-center justify-between px-4 py-3 rounded-[8px] border text-sm text-left transition-all',
                        firmSize === size
                          ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#F1F5F9]'
                          : 'border-[#1E3A5F] text-[#94A3B8] hover:border-[#2563EB]/50 hover:text-[#F1F5F9]'
                      )}
                    >
                      {size}
                      {firmSize === size && <Check className="h-4 w-4 text-[#2563EB]" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#F1F5F9]">Practice Areas</label>
                <div className="flex flex-wrap gap-2">
                  {PRACTICE_AREAS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleArea(area)}
                      className={cn(
                        'px-3 py-1.5 rounded-[999px] text-xs font-medium border transition-all',
                        selectedAreas.includes(area)
                          ? 'bg-[#2563EB] border-[#2563EB] text-white'
                          : 'border-[#1E3A5F] text-[#94A3B8] hover:border-[#2563EB]/50 hover:text-[#F1F5F9]'
                      )}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#F1F5F9]">Jurisdiction preferences</h2>
                <p className="text-sm text-[#94A3B8]">Which jurisdictions do you primarily work in?</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {JURISDICTIONS.map(({ id, label, flag }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleJurisdiction(id)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-4 rounded-[8px] border text-left transition-all',
                      selectedJurisdictions.includes(id)
                        ? 'border-[#2563EB] bg-[#2563EB]/10'
                        : 'border-[#1E3A5F] hover:border-[#2563EB]/50'
                    )}
                  >
                    <span className="text-2xl">{flag}</span>
                    <div>
                      <p className={cn('text-sm font-medium', selectedJurisdictions.includes(id) ? 'text-[#F1F5F9]' : 'text-[#94A3B8]')}>
                        {label}
                      </p>
                    </div>
                    {selectedJurisdictions.includes(id) && (
                      <Check className="h-4 w-4 text-[#2563EB] ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#F1F5F9]">Invite your team</h2>
                <p className="text-sm text-[#94A3B8]">Add colleagues to collaborate on contracts together.</p>
              </div>

              <div className="space-y-3">
                {inviteEmails.map((email, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="colleague@yourfirm.com"
                      value={email}
                      onChange={(e) => updateEmail(i, e.target.value)}
                      className="flex-1"
                    />
                    {inviteEmails.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEmail(i)}
                        className="h-10 w-10 flex items-center justify-center rounded-[8px] border border-[#1E3A5F] text-[#94A3B8] hover:text-[#EF4444] hover:border-[#EF4444]/50 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addEmail}
                  className="flex items-center gap-2 text-sm text-[#2563EB] hover:underline"
                >
                  <Plus className="h-4 w-4" />
                  Add another
                </button>
              </div>

              <Button variant="ghost" onClick={handleSkip} className="w-full text-[#94A3B8]">
                Skip for now
              </Button>
            </>
          )}

          {step === 4 && (
            <>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#F1F5F9]">You're all set! 🎉</h2>
                <p className="text-sm text-[#94A3B8]">Choose how you'd like to get started.</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {[
                  {
                    icon: Wand2,
                    title: 'Generate a contract',
                    desc: 'Describe your deal and let AI draft it for you in seconds.',
                    color: '#2563EB',
                    action: () => navigate('/generator'),
                  },
                  {
                    icon: Upload,
                    title: 'Upload an existing contract',
                    desc: 'Analyze, review, and improve a contract you already have.',
                    color: '#10B981',
                    action: () => navigate('/dashboard'),
                  },
                  {
                    icon: BookOpen,
                    title: 'Explore the clause library',
                    desc: 'Browse 100+ pre-built legal clauses ready to insert.',
                    color: '#F59E0B',
                    action: () => navigate('/clauses'),
                  },
                ].map(({ icon: Icon, title, desc, color, action }) => (
                  <button
                    key={title}
                    onClick={action}
                    className="flex items-start gap-4 p-4 rounded-[8px] border border-[#1E3A5F] hover:border-[#2563EB]/50 hover:bg-[#1E3A5F]/30 text-left transition-all group"
                  >
                    <div
                      className="h-10 w-10 rounded-[8px] flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Icon className="h-5 w-5" style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#F1F5F9]">{title}</p>
                      <p className="text-xs text-[#94A3B8] mt-0.5">{desc}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#94A3B8] group-hover:text-[#F1F5F9] transition-colors mt-3" />
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Navigation */}
          {step < 4 && (
            <div className="flex justify-between pt-2">
              <button
                onClick={() => step > 1 && setStep((s) => s - 1)}
                className={cn(
                  'text-sm text-[#94A3B8] hover:text-[#F1F5F9] transition-colors',
                  step === 1 && 'opacity-0 pointer-events-none'
                )}
              >
                Back
              </button>
              <Button onClick={handleNext}>
                {step === totalSteps - 1 ? 'Finish' : 'Continue'}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
