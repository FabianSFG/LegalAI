import { useState } from 'react'
import { GitCompare, Plus, Minus, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { cn } from '@/lib/utils'

const MOCK_CHANGES = [
  {
    type: 'deletion' as const,
    clauseName: 'Limitation of Liability',
    detail:
      'Original cap of $500,000 removed and replaced with unlimited liability for gross negligence. This significantly increases the risk exposure for Service Provider.',
  },
  {
    type: 'modification' as const,
    clauseName: 'Payment Terms',
    detail:
      'Payment terms changed from Net-30 to Net-60 days. Late fee rate reduced from 1.5% to 0.5% per month. This may impact cash flow and incentivizes delayed payment.',
  },
  {
    type: 'addition' as const,
    clauseName: 'Audit Rights',
    detail:
      'New clause grants Client unrestricted audit rights with only 5 days advance notice, allowing access to all financial records and systems at any time.',
  },
  {
    type: 'modification' as const,
    clauseName: 'IP Ownership',
    detail:
      'Ownership of pre-existing IP now transfers to Client upon execution rather than being retained by Service Provider. This is a material and unfavorable change.',
  },
  {
    type: 'deletion' as const,
    clauseName: 'Force Majeure',
    detail:
      'Force majeure clause entirely removed from Version B. Service Provider would now be liable for delays caused by circumstances outside their control.',
  },
  {
    type: 'addition' as const,
    clauseName: 'Non-Compete',
    detail:
      'New 3-year non-compete clause added covering all industries globally. This restriction is unusually broad and may be unenforceable in many jurisdictions.',
  },
]

const changeConfig = {
  addition: {
    label: 'Addition',
    color: '#10B981',
    borderColor: 'border-l-[#10B981]',
    bgColor: 'bg-[#10B981]/5',
    icon: Plus,
    variant: 'success' as const,
  },
  deletion: {
    label: 'Deletion',
    color: '#EF4444',
    borderColor: 'border-l-[#EF4444]',
    bgColor: 'bg-[#EF4444]/5',
    icon: Minus,
    variant: 'danger' as const,
  },
  modification: {
    label: 'Modified',
    color: '#F59E0B',
    borderColor: 'border-l-[#F59E0B]',
    bgColor: 'bg-[#F59E0B]/5',
    icon: AlertTriangle,
    variant: 'warning' as const,
  },
}

export default function Compare() {
  const { addToast } = useToast()
  const [versionA, setVersionA] = useState('')
  const [versionB, setVersionB] = useState('')
  const [comparing, setComparing] = useState(false)
  const [results, setResults] = useState<typeof MOCK_CHANGES | null>(null)

  const handleCompare = async () => {
    if (!versionA.trim() || !versionB.trim()) {
      addToast('Please paste both contract versions to compare.', 'warning')
      return
    }

    setComparing(true)
    setResults(null)
    await new Promise((r) => setTimeout(r, 2000))
    setResults(MOCK_CHANGES)
    setComparing(false)
    addToast('Comparison complete!', 'success')
  }

  const loadDemoData = () => {
    setVersionA(`SERVICE AGREEMENT — Version 1.0

This Service Agreement is entered into as of January 1, 2025.

LIMITATION OF LIABILITY: Service Provider's total liability shall not exceed $500,000 in any twelve-month period.

PAYMENT TERMS: Client shall pay all invoices within thirty (30) days. Late payments accrue interest at 1.5% per month.

IP OWNERSHIP: Service Provider retains all pre-existing intellectual property. Work product created specifically for Client transfers upon full payment.

FORCE MAJEURE: Neither party shall be liable for delays caused by circumstances beyond reasonable control, including acts of God, war, or natural disasters.

PAYMENT: Net-30 days from invoice date.`)

    setVersionB(`SERVICE AGREEMENT — Version 2.0 (Revised)

This Service Agreement is entered into as of January 1, 2025.

LIMITATION OF LIABILITY: Limitation of liability clause deleted. Provider is liable for all damages including those arising from gross negligence.

PAYMENT TERMS: Client shall pay all invoices within sixty (60) days. Late payments accrue interest at 0.5% per month.

IP OWNERSHIP: All intellectual property, including pre-existing IP used in the project, transfers to Client upon execution of this Agreement.

AUDIT RIGHTS: Client may audit all Service Provider records, systems, and financial accounts with five (5) days' written notice.

NON-COMPETE: Service Provider agrees not to compete with Client in any industry globally for a period of three (3) years following termination.`)

    addToast('Demo data loaded!', 'info')
  }

  return (
    <div className="p-6 space-y-6 max-w-full overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#F1F5F9]">Contract Comparison</h2>
          <p className="text-sm text-[#94A3B8]">Paste two versions of a contract to identify changes and risks.</p>
        </div>
        <Button variant="outline" size="sm" onClick={loadDemoData}>
          Load Demo
        </Button>
      </div>

      {/* Two panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[
          { label: 'Version A — Original', value: versionA, setter: setVersionA },
          { label: 'Version B — Revised', value: versionB, setter: setVersionB },
        ].map(({ label, value, setter }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#F1F5F9]">{label}</label>
            <textarea
              value={value}
              onChange={(e) => setter(e.target.value)}
              placeholder={`Paste ${label.toLowerCase()} here...`}
              rows={14}
              className="w-full rounded-[8px] border border-[#1E3A5F] bg-[#162440] px-4 py-3 text-sm text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none"
            />
          </div>
        ))}
      </div>

      {/* Compare button */}
      <Button
        className="w-full"
        size="lg"
        onClick={handleCompare}
        loading={comparing}
        disabled={comparing}
      >
        {!comparing && <GitCompare className="h-4 w-4" />}
        Compare Contracts
      </Button>

      {/* Results */}
      {comparing && (
        <div className="flex justify-center py-12">
          <Spinner label="Analyzing differences..." />
        </div>
      )}

      {results && !comparing && (
        <div className="space-y-4 animate-fade-in">
          {/* Summary */}
          <div className="rounded-[8px] bg-[#162440] border border-[#1E3A5F] p-4">
            <h3 className="text-sm font-semibold text-[#F1F5F9] mb-1">Analysis Summary</h3>
            <p className="text-sm text-[#94A3B8]">
              The revised contract contains{' '}
              <span className="text-[#EF4444] font-medium">2 significant deletions</span>,{' '}
              <span className="text-[#F59E0B] font-medium">2 material modifications</span>, and{' '}
              <span className="text-[#10B981] font-medium">2 new additions</span>. The overall risk profile has increased substantially — particularly around unlimited liability and the overly broad non-compete clause. Legal review is strongly recommended before execution.
            </p>
            <div className="flex gap-3 mt-3">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-[#EF4444]" />
                <span className="text-xs text-[#94A3B8]">2 Deletions</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                <span className="text-xs text-[#94A3B8]">2 Modifications</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span className="text-xs text-[#94A3B8]">2 Additions</span>
              </div>
            </div>
          </div>

          {/* Change cards */}
          <div className="space-y-3">
            {results.map((change, i) => {
              const config = changeConfig[change.type]
              const Icon = config.icon
              return (
                <div
                  key={i}
                  className={cn(
                    'rounded-[8px] border border-[#1E3A5F] border-l-4 p-4 animate-fade-in',
                    config.borderColor,
                    config.bgColor
                  )}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: `${config.color}20` }}
                    >
                      <Icon className="h-3.5 w-3.5" style={{ color: config.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-[#F1F5F9]">
                          {change.clauseName}
                        </span>
                        <Badge variant={config.variant}>{config.label}</Badge>
                      </div>
                      <p className="text-sm text-[#94A3B8]">{change.detail}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
