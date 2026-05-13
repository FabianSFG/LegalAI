import { useState } from 'react'
import {
  Building2, Users, CreditCard, Globe, Palette, Database,
  Plus, Trash2, CheckCircle, AlertTriangle, Crown, UserCheck, Eye, Edit3
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'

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

const MOCK_TEAM = [
  { id: '1', name: 'Alex Chen', email: 'alex.chen@lexfirm.com', role: 'Admin', status: 'active', you: true },
  { id: '2', name: 'Maya Kim', email: 'maya.kim@lexfirm.com', role: 'Partner', status: 'active', you: false },
  { id: '3', name: 'James Lee', email: 'james.lee@lexfirm.com', role: 'Associate', status: 'active', you: false },
  { id: '4', name: 'Sofia Reyes', email: 'sofia.reyes@lexfirm.com', role: 'Paralegal', status: 'active', you: false },
  { id: '5', name: 'Tom Walsh', email: 'tom.walsh@lexfirm.com', role: 'Associate', status: 'pending', you: false },
]

const ROLES = ['Admin', 'Partner', 'Associate', 'Paralegal', 'Client']

type Tab = 'firm' | 'team' | 'billing' | 'ai' | 'appearance'

const roleIcon = (role: string) => {
  if (role === 'Admin') return <Crown className="h-3.5 w-3.5 text-[#F59E0B]" />
  if (role === 'Partner') return <UserCheck className="h-3.5 w-3.5 text-[#2563EB]" />
  if (role === 'Associate') return <Edit3 className="h-3.5 w-3.5 text-[#10B981]" />
  return <Eye className="h-3.5 w-3.5 text-[#94A3B8]" />
}

export default function Settings() {
  const { profile } = useAuth()
  const [activeTab, setActiveTab] = useState<Tab>('firm')
  const [saved, setSaved] = useState(false)

  // Firm settings
  const [firmName, setFirmName] = useState(profile?.firmName ?? 'Lex & Partners LLP')
  const [firmSize, setFirmSize] = useState('11-50 attorneys')
  const [defaultJurisdictions, setDefaultJurisdictions] = useState<string[]>(['nsw', 'vic', 'fed'])
  const [timezone, setTimezone] = useState('Australia/Sydney')

  // Team
  const [team, setTeam] = useState(MOCK_TEAM)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('Associate')
  const [inviteSent, setInviteSent] = useState(false)

  // AI settings
  const [defaultTone, setDefaultTone] = useState('Balanced')
  const [maxTokens, setMaxTokens] = useState('2000')
  const [aiJurisdictions, setAiJurisdictions] = useState<string[]>(['nsw', 'fed'])

  // Appearance
  const [theme] = useState('dark')
  const [density, setDensity] = useState('comfortable')
  const [language, setLanguage] = useState('en-AU')

  const toggleJurisdiction = (id: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(prev => prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id])
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleInvite = () => {
    if (!inviteEmail) return
    setInviteSent(true)
    setTimeout(() => {
      setInviteSent(false)
      setInviteEmail('')
    }, 2000)
  }

  const removeTeamMember = (id: string) => {
    setTeam(prev => prev.filter(m => m.id !== id))
  }

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'firm', label: 'Firm', icon: Building2 },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'ai', label: 'AI Settings', icon: Globe },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ]

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#F1F5F9]">Settings</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Manage your firm settings, team, and preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-[#0D1B2E] border border-[#1E3A5F] rounded-xl p-1 flex-wrap">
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

      {/* ── FIRM TAB ── */}
      {activeTab === 'firm' && (
        <div className="space-y-6">
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#2563EB]" /> Firm Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Firm Name</label>
                <input
                  value={firmName}
                  onChange={e => setFirmName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Firm Size</label>
                <select
                  value={firmSize}
                  onChange={e => setFirmSize(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] transition-colors"
                >
                  {['Solo practitioner', '2-10 attorneys', '11-50 attorneys', '51-200 attorneys', '200+ attorneys'].map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Timezone</label>
                <select
                  value={timezone}
                  onChange={e => setTimezone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] transition-colors"
                >
                  <option value="Australia/Sydney">Australia/Sydney (AEST/AEDT)</option>
                  <option value="Australia/Melbourne">Australia/Melbourne (AEST/AEDT)</option>
                  <option value="Australia/Brisbane">Australia/Brisbane (AEST)</option>
                  <option value="Australia/Perth">Australia/Perth (AWST)</option>
                  <option value="Australia/Adelaide">Australia/Adelaide (ACST/ACDT)</option>
                  <option value="Australia/Darwin">Australia/Darwin (ACST)</option>
                  <option value="Australia/Hobart">Australia/Hobart (AEST/AEDT)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-1 flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#2563EB]" /> Default Jurisdictions
            </h3>
            <p className="text-xs text-[#94A3B8] mb-4">Pre-selected when creating new contracts</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {AUSTRALIA_JURISDICTIONS.map(({ id, label }) => {
                const selected = defaultJurisdictions.includes(id)
                return (
                  <button
                    key={id}
                    onClick={() => toggleJurisdiction(id, setDefaultJurisdictions)}
                    className={cn(
                      'flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] border text-sm text-left transition-all',
                      selected
                        ? 'bg-[#2563EB]/10 border-[#2563EB]/40 text-[#2563EB]'
                        : 'bg-[#0D1B2E] border-[#1E3A5F] text-[#94A3B8] hover:border-[#2563EB]/30 hover:text-[#F1F5F9]'
                    )}
                  >
                    <div className={cn(
                      'h-4 w-4 rounded flex items-center justify-center border flex-shrink-0',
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

          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className={cn(
                'flex items-center gap-2 px-6 py-2.5 rounded-[8px] text-sm font-semibold transition-all',
                saved ? 'bg-[#10B981] text-white' : 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white'
              )}
            >
              {saved ? <><CheckCircle className="h-4 w-4" /> Saved</> : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {/* ── TEAM TAB ── */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          {/* Invite */}
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
              <Plus className="h-4 w-4 text-[#2563EB]" /> Invite Team Member
            </h3>
            <div className="flex gap-3 flex-wrap">
              <input
                type="email"
                value={inviteEmail}
                onChange={e => setInviteEmail(e.target.value)}
                placeholder="colleague@lexfirm.com"
                className="flex-1 min-w-48 px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] placeholder-[#475569] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors"
              />
              <select
                value={inviteRole}
                onChange={e => setInviteRole(e.target.value)}
                className="px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] transition-colors"
              >
                {ROLES.filter(r => r !== 'Admin').map(r => <option key={r}>{r}</option>)}
              </select>
              <button
                onClick={handleInvite}
                className={cn(
                  'px-5 py-2.5 rounded-[8px] text-sm font-semibold transition-all whitespace-nowrap',
                  inviteSent ? 'bg-[#10B981] text-white' : 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white'
                )}
              >
                {inviteSent ? '✓ Sent!' : 'Send Invite'}
              </button>
            </div>
          </div>

          {/* Team list */}
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#1E3A5F] flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#F1F5F9] flex items-center gap-2">
                <Users className="h-4 w-4 text-[#2563EB]" /> Team Members
              </h3>
              <span className="text-xs text-[#94A3B8]">{team.length} members</span>
            </div>
            <div>
              {team.map((member, i) => (
                <div
                  key={member.id}
                  className={cn(
                    'flex items-center gap-4 px-6 py-4 transition-colors hover:bg-[#1E3A5F]/30',
                    i < team.length - 1 && 'border-b border-[#1E3A5F]'
                  )}
                >
                  <div className="h-9 w-9 rounded-full bg-[#2563EB]/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-[#2563EB]">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-[#F1F5F9]">{member.name}</p>
                      {member.you && <span className="text-xs text-[#94A3B8]">(you)</span>}
                    </div>
                    <p className="text-xs text-[#94A3B8]">{member.email}</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D1B2E] border border-[#1E3A5F]">
                    {roleIcon(member.role)}
                    <span className="text-xs font-medium text-[#94A3B8]">{member.role}</span>
                  </div>
                  <span className={cn(
                    'text-xs font-medium px-2 py-0.5 rounded-full',
                    member.status === 'active'
                      ? 'text-[#10B981] bg-[#10B981]/10'
                      : 'text-[#F59E0B] bg-[#F59E0B]/10'
                  )}>
                    {member.status === 'active' ? 'Active' : 'Pending'}
                  </span>
                  {!member.you && (
                    <button
                      onClick={() => removeTeamMember(member.id)}
                      className="p-1.5 text-[#475569] hover:text-[#EF4444] transition-colors rounded-[6px] hover:bg-[#EF4444]/10"
                      title="Remove member"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Role legend */}
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-[#F1F5F9] mb-3">Role Permissions</h3>
            <div className="space-y-2">
              {[
                { role: 'Admin', icon: Crown, color: '#F59E0B', desc: 'Full access — manage team, billing, firm settings, all contracts' },
                { role: 'Partner', icon: UserCheck, color: '#2563EB', desc: 'Create, edit, approve, and share any contract. View all analytics' },
                { role: 'Associate', icon: Edit3, color: '#10B981', desc: 'Create and edit assigned contracts. View own analytics' },
                { role: 'Paralegal', icon: Eye, color: '#94A3B8', desc: 'View and comment on contracts. Cannot create or approve' },
                { role: 'Client', icon: Eye, color: '#475569', desc: 'Read-only access to shared contracts. Can sign via portal' },
              ].map(({ role, icon: Icon, color, desc }) => (
                <div key={role} className="flex items-start gap-3 p-3 rounded-[8px] bg-[#0D1B2E]">
                  <Icon className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color }} />
                  <div>
                    <span className="text-xs font-semibold" style={{ color }}>{role}</span>
                    <span className="text-xs text-[#94A3B8] ml-2">{desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── BILLING TAB ── */}
      {activeTab === 'billing' && (
        <div className="space-y-6">
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-[#F1F5F9]">Current Plan</h3>
                <p className="text-xs text-[#94A3B8] mt-0.5">Your subscription details</p>
              </div>
              <span className="px-3 py-1 text-xs font-semibold bg-[#2563EB] text-white rounded-full">Pro Trial</span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Contracts this month', value: '12', limit: '/ unlimited' },
                { label: 'AI generations', value: '47', limit: '/ unlimited' },
                { label: 'Team members', value: '5', limit: '/ unlimited' },
              ].map(({ label, value, limit }) => (
                <div key={label} className="bg-[#0D1B2E] rounded-[8px] p-4 border border-[#1E3A5F]">
                  <p className="text-xs text-[#94A3B8] mb-1">{label}</p>
                  <p className="text-xl font-bold text-[#F1F5F9]">{value} <span className="text-xs font-normal text-[#475569]">{limit}</span></p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#2563EB]/5 border border-[#2563EB]/20 rounded-[8px]">
              <AlertTriangle className="h-4 w-4 text-[#F59E0B] flex-shrink-0" />
              <p className="text-sm text-[#94A3B8]">Trial ends in <span className="text-[#F1F5F9] font-medium">14 days</span>. Upgrade to keep access after your trial.</p>
              <button className="ml-auto px-4 py-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-semibold rounded-[8px] transition-colors whitespace-nowrap">
                Upgrade Now
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Starter', price: 'AU$49', period: '/mo', desc: 'For solo practitioners', features: ['5 contracts/month', '20 AI generations', '1 user', 'PDF export'] },
              { name: 'Pro', price: 'AU$149', period: '/mo', desc: 'For small firms', features: ['Unlimited contracts', 'Unlimited AI', '10 users', 'All features'], highlight: true },
            ].map(plan => (
              <div key={plan.name} className={cn(
                'rounded-xl p-6 border',
                plan.highlight
                  ? 'bg-[#2563EB]/5 border-[#2563EB]/30'
                  : 'bg-[#162440] border-[#1E3A5F]'
              )}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-sm font-semibold text-[#F1F5F9]">{plan.name}</h4>
                    <p className="text-xs text-[#94A3B8]">{plan.desc}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-[#F1F5F9]">{plan.price}</span>
                    <span className="text-xs text-[#94A3B8]">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <CheckCircle className="h-3.5 w-3.5 text-[#10B981] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={cn(
                  'w-full py-2 rounded-[8px] text-sm font-semibold transition-colors',
                  plan.highlight
                    ? 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white'
                    : 'bg-[#0D1B2E] border border-[#1E3A5F] text-[#94A3B8] hover:text-[#F1F5F9]'
                )}>
                  {plan.highlight ? 'Select Pro' : 'Select Starter'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── AI SETTINGS TAB ── */}
      {activeTab === 'ai' && (
        <div className="space-y-6">
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
              <Database className="h-4 w-4 text-[#2563EB]" /> AI Generation Defaults
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Default Tone</label>
                <select
                  value={defaultTone}
                  onChange={e => setDefaultTone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] transition-colors"
                >
                  {['Balanced', 'Client-favorable', 'Provider-favorable', 'Conservative'].map(t => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Max Output Tokens</label>
                <select
                  value={maxTokens}
                  onChange={e => setMaxTokens(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] transition-colors"
                >
                  <option value="1000">1,000 (faster)</option>
                  <option value="2000">2,000 (recommended)</option>
                  <option value="4000">4,000 (comprehensive)</option>
                </select>
              </div>
            </div>
            <div className="mt-4 p-4 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px]">
              <p className="text-xs font-medium text-[#94A3B8] mb-1">Model</p>
              <p className="text-sm text-[#F1F5F9] font-mono">claude-sonnet-4-20250514</p>
              <p className="text-xs text-[#475569] mt-0.5">All AI features use Anthropic Claude via secure Edge Function proxy</p>
            </div>
          </div>

          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-1 flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#2563EB]" /> AI Default Jurisdictions
            </h3>
            <p className="text-xs text-[#94A3B8] mb-4">The AI will apply these jurisdiction laws when generating contracts</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {AUSTRALIA_JURISDICTIONS.map(({ id, label }) => {
                const selected = aiJurisdictions.includes(id)
                return (
                  <button
                    key={id}
                    onClick={() => toggleJurisdiction(id, setAiJurisdictions)}
                    className={cn(
                      'flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] border text-sm text-left transition-all',
                      selected
                        ? 'bg-[#2563EB]/10 border-[#2563EB]/40 text-[#2563EB]'
                        : 'bg-[#0D1B2E] border-[#1E3A5F] text-[#94A3B8] hover:border-[#2563EB]/30 hover:text-[#F1F5F9]'
                    )}
                  >
                    <div className={cn(
                      'h-4 w-4 rounded flex items-center justify-center border flex-shrink-0',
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

          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className={cn(
                'flex items-center gap-2 px-6 py-2.5 rounded-[8px] text-sm font-semibold transition-all',
                saved ? 'bg-[#10B981] text-white' : 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white'
              )}
            >
              {saved ? <><CheckCircle className="h-4 w-4" /> Saved</> : 'Save Settings'}
            </button>
          </div>
        </div>
      )}

      {/* ── APPEARANCE TAB ── */}
      {activeTab === 'appearance' && (
        <div className="space-y-6">
          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4 flex items-center gap-2">
              <Palette className="h-4 w-4 text-[#2563EB]" /> Theme
            </h3>
            <div className="grid grid-cols-2 gap-3 max-w-sm">
              {[
                { id: 'dark', label: 'Dark (Default)', bg: '#0D1B2E', surface: '#162440' },
                { id: 'darker', label: 'Ultra Dark', bg: '#080F1A', surface: '#0D1B2E' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => {}}
                  className={cn(
                    'p-3 rounded-[8px] border-2 transition-all text-left',
                    theme === t.id ? 'border-[#2563EB]' : 'border-[#1E3A5F] hover:border-[#2563EB]/40'
                  )}
                  style={{ background: t.bg }}
                >
                  <div className="h-10 rounded-[6px] mb-2" style={{ background: t.surface }} />
                  <p className="text-xs font-medium text-[#94A3B8]">{t.label}</p>
                  {theme === t.id && (
                    <div className="flex items-center gap-1 mt-1">
                      <CheckCircle className="h-3 w-3 text-[#2563EB]" />
                      <span className="text-xs text-[#2563EB]">Active</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4">Display Density</h3>
            <div className="flex gap-3">
              {['compact', 'comfortable', 'spacious'].map(d => (
                <button
                  key={d}
                  onClick={() => setDensity(d)}
                  className={cn(
                    'px-4 py-2 rounded-[8px] text-sm font-medium border capitalize transition-all',
                    density === d
                      ? 'bg-[#2563EB] border-[#2563EB] text-white'
                      : 'bg-[#0D1B2E] border-[#1E3A5F] text-[#94A3B8] hover:text-[#F1F5F9]'
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#162440] border border-[#1E3A5F] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#F1F5F9] mb-4">Language & Region</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Language</label>
                <select
                  value={language}
                  onChange={e => setLanguage(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] transition-colors"
                >
                  <option value="en-AU">English (Australia)</option>
                  <option value="en-US">English (United States)</option>
                  <option value="en-GB">English (United Kingdom)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Date Format</label>
                <select className="w-full px-3 py-2.5 bg-[#0D1B2E] border border-[#1E3A5F] rounded-[8px] text-sm text-[#F1F5F9] focus:outline-none focus:border-[#2563EB] transition-colors">
                  <option>DD/MM/YYYY (Australian)</option>
                  <option>MM/DD/YYYY (US)</option>
                  <option>YYYY-MM-DD (ISO)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className={cn(
                'flex items-center gap-2 px-6 py-2.5 rounded-[8px] text-sm font-semibold transition-all',
                saved ? 'bg-[#10B981] text-white' : 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white'
              )}
            >
              {saved ? <><CheckCircle className="h-4 w-4" /> Saved</> : 'Save Changes'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
