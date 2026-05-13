import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Wand2, Copy, Download, ExternalLink, FileText, Shield, Briefcase, Code, Truck, Handshake } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Spinner } from '@/components/ui/spinner'
import { useToast } from '@/components/ui/toast'
import { useCreateContract } from '@/hooks/useContracts'
import { cn } from '@/lib/utils'

const CONTRACT_TYPES = [
  { id: 'service_agreement', label: 'Service Agreement', icon: Briefcase, color: '#2563EB' },
  { id: 'nda', label: 'NDA', icon: Shield, color: '#10B981' },
  { id: 'employment', label: 'Employment', icon: FileText, color: '#F59E0B' },
  { id: 'software_license', label: 'Software License', icon: Code, color: '#8B5CF6' },
  { id: 'vendor', label: 'Vendor Agreement', icon: Truck, color: '#EF4444' },
  { id: 'partnership', label: 'Partnership', icon: Handshake, color: '#EC4899' },
]

const JURISDICTIONS = [
  'New South Wales',
  'Victoria',
  'Queensland',
  'Western Australia',
  'South Australia',
  'Tasmania',
  'Australian Capital Territory',
  'Northern Territory',
  'Federal (Commonwealth)',
]

const TONES = [
  { value: 'balanced', label: 'Balanced' },
  { value: 'client', label: 'Client-favorable' },
  { value: 'provider', label: 'Provider-favorable' },
  { value: 'conservative', label: 'Conservative' },
]

function generateMockContract(type: string, jurisdiction: string, brief: string): string {
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  const typeLabels: Record<string, string> = {
    service_agreement: 'SERVICE AGREEMENT',
    nda: 'NON-DISCLOSURE AGREEMENT',
    employment: 'EMPLOYMENT AGREEMENT',
    software_license: 'SOFTWARE LICENSE AGREEMENT',
    vendor: 'VENDOR AGREEMENT',
    partnership: 'PARTNERSHIP AGREEMENT',
  }
  const title = typeLabels[type] || 'CONTRACT AGREEMENT'

  return `${title}

This ${title} (the "Agreement") is entered into as of ${date} (the "Effective Date"), by and between:

PARTY A: [Client Name], a corporation duly organized and existing under the laws of the State of ${jurisdiction} (hereinafter "Client"); and

PARTY B: [Service Provider Name], a limited liability company organized and existing under the laws of the State of ${jurisdiction} (hereinafter "Service Provider").

RECITALS

WHEREAS, Client desires to engage Service Provider to provide certain professional services as more particularly described herein; and

WHEREAS, Service Provider desires to provide such services to Client, subject to the terms and conditions set forth herein;

NOW, THEREFORE, in consideration of the mutual covenants, promises, and agreements set forth herein, and for other good and valuable consideration, the receipt and sufficiency of which are hereby acknowledged, the parties agree as follows:

1. SERVICES

1.1 Scope of Services. Service Provider shall perform the services described in Exhibit A attached hereto and incorporated by reference (the "Services"). The Services are based on the following description provided by Client: "${brief.slice(0, 200)}${brief.length > 200 ? '...' : ''}".

1.2 Service Standards. Service Provider shall perform the Services in a professional and workmanlike manner, consistent with industry standards and best practices applicable to the type of services being performed.

1.3 Deliverables. Service Provider shall provide Client with all work product, deliverables, and documentation specified in Exhibit A (collectively, the "Deliverables") by the deadlines set forth therein.

2. TERM

2.1 Initial Term. This Agreement shall commence on the Effective Date and shall continue for a period of one (1) year, unless earlier terminated pursuant to Section 9 hereof (the "Initial Term").

2.2 Renewal. Upon expiration of the Initial Term, this Agreement shall automatically renew for successive one (1) year periods (each, a "Renewal Term," and together with the Initial Term, the "Term"), unless either party provides the other with written notice of non-renewal at least thirty (30) days prior to the end of the then-current term.

3. COMPENSATION AND PAYMENT

3.1 Fees. In consideration for the performance of the Services, Client shall pay Service Provider the fees set forth in Exhibit B (the "Fees"). All Fees are exclusive of applicable taxes.

3.2 Invoicing. Service Provider shall issue invoices to Client on a monthly basis, or as otherwise specified in Exhibit B. Each invoice shall describe in reasonable detail the Services performed and the Fees charged.

3.3 Payment Terms. Client shall pay each undisputed invoice within thirty (30) days of the invoice date. Late payments shall accrue interest at the rate of 1.5% per month, or the maximum rate permitted by applicable law, whichever is less.

3.4 Expenses. Client shall reimburse Service Provider for all pre-approved, reasonable, and documented out-of-pocket expenses incurred in connection with the Services.

4. INTELLECTUAL PROPERTY

4.1 Work Product Ownership. All Deliverables created by Service Provider in connection with the Services shall be considered works made for hire and shall be the exclusive property of Client upon full payment of all applicable Fees. To the extent any Deliverable is not a work made for hire, Service Provider hereby irrevocably assigns to Client all right, title, and interest therein.

4.2 Pre-Existing IP. Each party retains all rights in its pre-existing intellectual property. Service Provider hereby grants Client a limited, non-exclusive, royalty-free license to use Service Provider's pre-existing intellectual property solely to the extent incorporated into the Deliverables.

4.3 License Grant Back. Client hereby grants Service Provider a limited, non-exclusive license to use the Deliverables solely for the purpose of performing the Services.

5. CONFIDENTIALITY

5.1 Confidential Information. Each party (the "Receiving Party") agrees to hold in strict confidence all non-public, proprietary, or confidential information of the other party (the "Disclosing Party") that is designated as confidential or that reasonably should be understood to be confidential ("Confidential Information").

5.2 Obligations. The Receiving Party shall: (a) not disclose Confidential Information to any third party without the Disclosing Party's prior written consent; (b) use Confidential Information only for the purposes of this Agreement; and (c) protect Confidential Information with the same degree of care used to protect its own confidential information, but in no event less than reasonable care.

5.3 Duration. The obligations under this Section 5 shall survive the termination or expiration of this Agreement for a period of five (5) years.

6. REPRESENTATIONS AND WARRANTIES

6.1 Mutual Representations. Each party represents and warrants that: (a) it has the full power and authority to enter into and perform its obligations under this Agreement; (b) this Agreement constitutes a valid and binding obligation; and (c) the execution and performance of this Agreement does not conflict with any applicable law or any agreement to which it is a party.

6.2 Service Provider Warranties. Service Provider represents and warrants that: (a) the Services will be performed in a professional and workmanlike manner; (b) the Deliverables will conform to the specifications set forth in Exhibit A; and (c) the Services and Deliverables will not infringe any third-party intellectual property rights.

7. INDEMNIFICATION

Each party (the "Indemnifying Party") shall defend, indemnify, and hold harmless the other party and its affiliates, officers, directors, employees, and agents (collectively, "Indemnified Parties") from and against any claims, losses, damages, liabilities, costs, and expenses (including reasonable attorneys' fees) arising from: (a) any material breach of this Agreement by the Indemnifying Party; (b) any negligence or willful misconduct of the Indemnifying Party; or (c) any infringement of third-party intellectual property rights by the Indemnifying Party.

8. LIMITATION OF LIABILITY

8.1 Exclusion of Consequential Damages. IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

8.2 Cap on Liability. EACH PARTY'S TOTAL LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT SHALL NOT EXCEED THE TOTAL FEES PAID OR PAYABLE BY CLIENT TO SERVICE PROVIDER IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.

9. TERMINATION

9.1 Termination for Convenience. Either party may terminate this Agreement upon thirty (30) days' prior written notice to the other party.

9.2 Termination for Cause. Either party may terminate this Agreement immediately upon written notice if the other party: (a) materially breaches this Agreement and fails to cure such breach within fifteen (15) days of written notice; or (b) becomes insolvent, makes an assignment for the benefit of creditors, or is subject to bankruptcy proceedings.

9.3 Effect of Termination. Upon termination, all outstanding Fees for Services performed shall be due and payable, and each party shall return or destroy the other party's Confidential Information.

10. GENERAL PROVISIONS

10.1 Governing Law. This Agreement shall be governed by the laws of the State of ${jurisdiction}, without regard to its conflict of laws principles.

10.2 Dispute Resolution. Any dispute arising under this Agreement shall be submitted to binding arbitration in ${jurisdiction} under the Commercial Arbitration Rules of the American Arbitration Association.

10.3 Entire Agreement. This Agreement, together with all Exhibits, constitutes the entire agreement between the parties and supersedes all prior agreements relating to its subject matter.

10.4 Amendment. This Agreement may only be amended by a written instrument signed by authorized representatives of both parties.

10.5 Severability. If any provision of this Agreement is held invalid or unenforceable, the remaining provisions shall continue in full force and effect.

10.6 Notices. All notices shall be in writing and delivered by email (with confirmation), overnight courier, or certified mail to the addresses set forth below.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the Effective Date.

CLIENT:                              SERVICE PROVIDER:

________________________             ________________________
Name:  ___________________           Name:  ___________________
Title: ___________________           Title: ___________________
Date:  ___________________           Date:  ___________________


EXHIBIT A — SCOPE OF SERVICES

[Detailed description of services to be provided, including specific deliverables, timelines, and acceptance criteria.]

EXHIBIT B — FEE SCHEDULE

[Detailed fee structure, payment milestones, and any applicable rate cards.]`
}

export default function Generator() {
  const navigate = useNavigate()
  const { addToast } = useToast()
  const createContract = useCreateContract()

  const [selectedType, setSelectedType] = useState('')
  const [brief, setBrief] = useState('')
  const [jurisdiction, setJurisdiction] = useState('New South Wales')
  const [tone, setTone] = useState('balanced')
  const [generating, setGenerating] = useState(false)
  const [generatedText, setGeneratedText] = useState('')
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const indexRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!generatedText || !isTyping) return
    indexRef.current = 0
    setDisplayedText('')

    intervalRef.current = setInterval(() => {
      indexRef.current += 4
      if (indexRef.current >= generatedText.length) {
        setDisplayedText(generatedText)
        setIsTyping(false)
        if (intervalRef.current) clearInterval(intervalRef.current)
      } else {
        setDisplayedText(generatedText.slice(0, indexRef.current))
      }
    }, 16)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [generatedText, isTyping])

  const handleGenerate = async () => {
    if (!selectedType) {
      addToast('Please select a contract type.', 'warning')
      return
    }
    if (!brief.trim()) {
      addToast('Please describe your deal.', 'warning')
      return
    }

    setGenerating(true)
    setDisplayedText('')
    setGeneratedText('')

    // Simulate API call delay
    await new Promise((r) => setTimeout(r, 1800))

    const text = generateMockContract(selectedType, jurisdiction, brief)
    setGeneratedText(text)
    setIsTyping(true)
    setGenerating(false)
    addToast('Contract generated successfully!', 'success')
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(displayedText)
    addToast('Contract copied to clipboard!', 'success')
  }

  const handleOpenInEditor = async () => {
    const result = await createContract.mutateAsync({
      title: `New ${CONTRACT_TYPES.find((t) => t.id === selectedType)?.label ?? 'Contract'}`,
      type: selectedType as never,
      content: displayedText,
      jurisdiction,
    })
    navigate(`/editor/${result.id}`)
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* LEFT — Inputs */}
      <div className="w-80 flex-shrink-0 border-r border-[#1E3A5F] bg-[#162440] flex flex-col overflow-y-auto">
        <div className="p-5 space-y-5">
          {/* Contract type grid */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#F1F5F9]">Contract Type</label>
            <div className="grid grid-cols-2 gap-2">
              {CONTRACT_TYPES.map(({ id, label, icon: Icon, color }) => (
                <button
                  key={id}
                  onClick={() => setSelectedType(id)}
                  className={cn(
                    'flex flex-col items-center gap-2 p-3 rounded-[8px] border text-center transition-all',
                    selectedType === id
                      ? 'border-[#2563EB] bg-[#2563EB]/10'
                      : 'border-[#1E3A5F] hover:border-[#2563EB]/40 hover:bg-[#1E3A5F]/30'
                  )}
                >
                  <div
                    className="h-8 w-8 rounded-[6px] flex items-center justify-center"
                    style={{ backgroundColor: `${color}25` }}
                  >
                    <Icon className="h-4 w-4" style={{ color }} />
                  </div>
                  <span className={cn('text-xs font-medium leading-tight', selectedType === id ? 'text-[#F1F5F9]' : 'text-[#94A3B8]')}>
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Brief */}
          <Textarea
            label="Describe Your Deal"
            placeholder="e.g., Software development services for 12 months, $150k fixed fee. Client is a fintech startup. Provider is a boutique dev shop based in NYC. Need strong IP assignment and payment milestone clauses..."
            rows={8}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
          />

          {/* Jurisdiction */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#F1F5F9]">Jurisdiction</label>
            <select
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value)}
              className="w-full h-10 rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] px-3 text-sm text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              {JURISDICTIONS.map((j) => (
                <option key={j} value={j}>{j}</option>
              ))}
            </select>
          </div>

          {/* Tone */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#F1F5F9]">Tone / Stance</label>
            <div className="grid grid-cols-2 gap-2">
              {TONES.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setTone(value)}
                  className={cn(
                    'py-2 px-3 rounded-[8px] border text-xs font-medium transition-all',
                    tone === value
                      ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#F1F5F9]'
                      : 'border-[#1E3A5F] text-[#94A3B8] hover:border-[#2563EB]/40'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handleGenerate}
            loading={generating}
            disabled={generating || isTyping}
          >
            {!generating && <Wand2 className="h-4 w-4" />}
            Generate Contract
          </Button>
        </div>
      </div>

      {/* RIGHT — Output */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {!generating && !displayedText && !isTyping ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
            <div className="h-16 w-16 rounded-[12px] bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center mb-4">
              <Wand2 className="h-8 w-8 text-[#2563EB]" />
            </div>
            <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2">Ready to generate</h3>
            <p className="text-sm text-[#94A3B8] max-w-sm">
              Select a contract type, describe your deal on the left, then click Generate Contract.
            </p>
          </div>
        ) : generating ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <Spinner label="Generating your contract..." />
            <p className="text-xs text-[#94A3B8] mt-4">Analyzing brief · Selecting clauses · Drafting terms</p>
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E3A5F] bg-[#162440] flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span className="text-sm font-medium text-[#F1F5F9]">
                  {isTyping ? 'Generating...' : 'Contract Ready'}
                </span>
                {!isTyping && (
                  <span className="text-xs text-[#94A3B8]">
                    ({displayedText.split(/\s+/).length} words)
                  </span>
                )}
              </div>
              {!isTyping && (
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </Button>
                  <Button size="sm" onClick={handleOpenInEditor}>
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in Editor
                  </Button>
                </div>
              )}
            </div>

            {/* Contract text */}
            <div className="flex-1 overflow-y-auto bg-white p-8">
              <div className="max-w-3xl mx-auto">
                <pre
                  className="typewriter text-sm"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif', lineHeight: 1.8, color: '#1e293b', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
                >
                  {displayedText}
                  {isTyping && <span className="animate-pulse">▌</span>}
                </pre>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
