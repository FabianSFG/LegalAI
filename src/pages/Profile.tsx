import { useState } from 'react'
import { User, Mail, Building2, Briefcase, MapPin, Camera, Shield, Bell, Key, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'

const ROLES = ['Partner', 'Associate', 'Paralegal', 'In-house', 'Other']

const AUSTRALIA_JURISDICTIONS = [
  { id: 'nsw', label: 'New South Wales' },
  { id: 'vic', label: 'Victoria' },
  { id: 'qld', label: 'Queensland' },
  { id: 'wa', label: 'Western Australia' },
  { id: 'sa', label: 'South Australia' },
  { id: 'tas', label: 'Tasmania' },
  { id: 'act', label: 'Australian Capital Territory' },
  { id: 'nt', label: 'Northern Territory' },
  { id: 'fed', label: 'Federal (Commonwealth)' },
]

const PRACTICE_AREAS = [
  'Corporate Law', 'M&A', 'Employment', 'Intellectual Property',
  'Real Estate', 'Litigation', 'Tax', 'Privacy & Data', 'Finance', 'Compliance'
]

type Tab = 'personal' | 'security' | 'notifications'

export default function Profile() {
  const { profile } = useAuth()
  const [activeTab, setActiveTab] = useState<Tab>('personal')
  const [saved, setSaved] = useState(false)

  // Personal info state
  const [fullName, setFullName] = useState(profile?.fullName ?? 'Alex Chen')
  const [email] = useState(profile?.email ?? 'alex.chen@lexfirm.com')
  const [firmName, setFirmName] = useState(profile?.firmName ?? 'Lex & Partners LLP')
  const [role, setRole] = useState('Partner')
  const [phone, setPhone] = useState('+61 2 9000 0000')
  const [bio, setBio] = useState('Senior partner specialising in corporate law and M&A transactions across Australian and Asia-Pacific markets.')
  const [selectedJurisdictions, setSelectedJurisdictions] = useState<string[]>(['nsw', 'vic', 'fed'])
  const [selectedPracticeAreas, setSelectedPracticeAreas] = useState<string[]>(['Corporate Law', 'M&A'])

  // Security state
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Notification state
  const [notif, setNotif] = useState({
    contractShared: true,
    riskAlert: true,
    commentAdded: true,
    deadlineReminder: true,
    weeklyDigest: false,
    productUpdates: false,
  })

  const toggleJurisdiction = (id: string) => {
    setSelectedJurisdictions(prev =>
      prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id]
    )
  }

  const togglePracticeArea = (area: string) => {
    setSelectedPracticeAreas(prev =>
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    )
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ]

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#F1F5F9]">Profile</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Manage your personal information and preferences</p>
      </div>

      {/* Avatar card */}
      <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6 mb-6 flex items-center gap-6">
        <div className="relative">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="text-2xl font-semibold bg-[#2563EB]/20 text-[#2563EB]">
              {getInitials(fullName)}
            </AvatarFallback>
          </Avatar>
          <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-[#2563EB] flex items-center justify-center hover:bg-[#1d4ed8] transition-colors shadow-lg">
            <Camera className="h-3.5 w-3.5 text-white" />
          </button>
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-[#F1F5F9]">{fullName}</h2>
          <p className="text-sm text-[#94A3B8]">{role} · {firmName}</p>
          <p className="text-sm text-[#94A3B8] mt-0.5">{email}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/20">
          <div className="h-2 w-2 rounded-full bg-[#10B981]" />
          <span className="text-xs font-medium text-[#10B981]">Active</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-[#0D1B2E] border border-[#1E3A5F] rounded-xl p-1 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-[8px] text-sm font-medium transition-all',
              activeTab === id
                ? 'bg-[#2563EB] text-white shadow'
                : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#162440]'
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'personal' && (
        <div className="space-y-6">
          {/* Basic info */}
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
              <User className="h-4 w-4 text-[#2563EB]" /> Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Full Name</label>
                <input
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Work Email</label>
                <input
                  value={email}
                  disabled
                  className="w-full px-3 py-2.5 bg-[#0D1B2E]/50 border border-[#1E3A5F] rounded-[8px] text-sm text-[#475569] cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Phone</label>
                <input
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Role</label>
                <select
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                >
                  {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Bio</label>
              <textarea
                value={bio}
                onChange={e => setBio(e.target.value)}
                rows={3}
                className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Firm info */}
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#2563EB]" /> Firm Information
            </h3>
            <div>
              <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Firm / Company Name</label>
              <input
                value={firmName}
                onChange={e => setFirmName(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
              />
            </div>
          </div>

          {/* Jurisdictions */}
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-1 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#2563EB]" /> Australian Jurisdictions
            </h3>
            <p className="text-xs text-[#94A3B8] mb-4">Select the jurisdictions you primarily practise in</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {AUSTRALIA_JURISDICTIONS.map(({ id, label }) => {
                const selected = selectedJurisdictions.includes(id)
                return (
                  <button
                    key={id}
                    onClick={() => toggleJurisdiction(id)}
                    className={cn(
                      'flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] border text-sm text-left transition-all',
                      selected
                        ? 'bg-[#2563EB]/10 border-[#2563EB]/40 text-[#2563EB]'
                        : 'bg-[#0D1B2E] border-[#1E3A5F] text-[#94A3B8] hover:border-[#2563EB]/30 hover:text-[#F1F5F9]'
                    )}
                  >
                    <div className={cn(
                      'h-4 w-4 rounded flex items-center justify-center border flex-shrink-0 transition-colors',
                      selected ? 'bg-[#2563EB] border-[#2563EB]' : 'border-[#475569]'
                    )}>
                      {selected && <CheckCircle className="h-3 w-3 text-white" />}
                    </div>
                    <span className="font-medium">{label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Practice areas */}
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-1 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#2563EB]" /> Practice Areas
            </h3>
            <p className="text-xs text-[#94A3B8] mb-4">Select your areas of expertise</p>
            <div className="flex flex-wrap gap-2">
              {PRACTICE_AREAS.map(area => {
                const selected = selectedPracticeAreas.includes(area)
                return (
                  <button
                    key={area}
                    onClick={() => togglePracticeArea(area)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                      selected
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-[#0D1B2E] border-[#1E3A5F] text-[#94A3B8] hover:border-[#2563EB]/40 hover:text-[#F1F5F9]'
                    )}
                  >
                    {area}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Save */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className={cn(
                'flex items-center gap-2 px-6 py-2.5 rounded-[8px] text-sm font-semibold transition-all',
                saved
                  ? 'bg-[#10B981] text-white'
                  : 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white'
              )}
            >
              {saved ? <><CheckCircle className="h-4 w-4" /> Saved</> : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
              <Key className="h-4 w-4 text-[#2563EB]" /> Change Password
            </h3>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                />
              </div>
              <button
                onClick={handleSave}
                className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-sm font-semibold rounded-[8px] transition-colors"
              >
                Update Password
              </button>
            </div>
          </div>

          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-1 flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#2563EB]" /> Two-Factor Authentication
            </h3>
            <p className="text-sm text-[#94A3B8] mb-4">Add an extra layer of security to your account using an authenticator app.</p>
            <div className="flex items-center justify-between p-4 bg-[#0D1B2E] rounded-[8px] border border-[#1E3A5F]">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-[8px] bg-[#F59E0B]/10 flex items-center justify-center">
                  <Shield className="h-4 w-4 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F1F5F9]">Authenticator App</p>
                  <p className="text-xs text-[#94A3B8]">Not enabled</p>
                </div>
              </div>
              <button className="px-4 py-2 text-xs font-semibold bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] rounded-[8px] hover:bg-[#F59E0B]/20 transition-colors">
                Enable
              </button>
            </div>
          </div>

          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4">Active Sessions</h3>
            {[
              { device: 'Chrome on macOS', location: 'Sydney, NSW', time: 'Current session', current: true },
              { device: 'Safari on iPhone', location: 'Melbourne, VIC', time: '2 hours ago', current: false },
            ].map((session, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-[#1E3A5F] last:border-0">
                <div>
                  <p className="text-sm font-medium text-[#F1F5F9]">{session.device}</p>
                  <p className="text-xs text-[#94A3B8]">{session.location} · {session.time}</p>
                </div>
                {session.current
                  ? <span className="text-xs text-[#10B981] font-medium">This device</span>
                  : <button className="text-xs text-[#EF4444] hover:underline">Revoke</button>
                }
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6 space-y-1">
          <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
            <Bell className="h-4 w-4 text-[#2563EB]" /> Email Notifications
          </h3>
          {(Object.keys(notif) as (keyof typeof notif)[]).map(key => {
            const labels: Record<keyof typeof notif, { title: string; desc: string }> = {
              contractShared: { title: 'Contract shared with you', desc: 'When a colleague shares a contract' },
              riskAlert: { title: 'High risk alert', desc: 'When a contract risk score exceeds 70' },
              commentAdded: { title: 'New comment', desc: 'When someone comments on your contract' },
              deadlineReminder: { title: 'Deadline reminder', desc: '7 days before a contract expires' },
              weeklyDigest: { title: 'Weekly digest', desc: 'Summary of contract activity every Monday' },
              productUpdates: { title: 'Product updates', desc: 'New features and announcements' },
            }
            return (
              <div key={key} className="flex items-center justify-between py-3.5 border-b border-[#1E3A5F] last:border-0">
                <div>
                  <p className="text-sm font-medium text-[#F1F5F9]">{labels[key].title}</p>
                  <p className="text-xs text-[#94A3B8]">{labels[key].desc}</p>
                </div>
                <button
                  onClick={() => setNotif(n => ({ ...n, [key]: !n[key] }))}
                  className={cn(
                    'relative inline-flex h-5 w-9 items-center rounded-full transition-colors flex-shrink-0',
                    notif[key] ? 'bg-[#2563EB]' : 'bg-[#1E3A5F]'
                  )}
                >
                  <span className={cn(
                    'inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform',
                    notif[key] ? 'translate-x-4.5' : 'translate-x-0.5'
                  )} />
                </button>
              </div>
            )
          })}
          <div className="pt-4 flex justify-end">
            <button
              onClick={handleSave}
              className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-sm font-semibold rounded-[8px] transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
