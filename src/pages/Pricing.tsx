import { useState } from 'react'
import { Check, X, Shield, Scale, Lock, FileText, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="min-h-full p-6 md:p-10 max-w-7xl mx-auto space-y-16">
      {/* HEADER SECTION */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-[#e8f0fe] tracking-tight">
          Simple, transparent pricing
        </h1>
        <p className="text-lg text-[#94a3b8] max-w-2xl mx-auto">
          Your client data never leaves Australia. Choose the deployment that fits your firm.
        </p>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <span className={cn("text-sm font-medium transition-colors", !isAnnual ? "text-[#e8f0fe]" : "text-[#94a3b8]")}>Monthly</span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative inline-flex h-6 w-11 items-center rounded-full bg-[#1E3A5F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 focus:ring-offset-[#0D1B2E]"
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                isAnnual ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
          <div className="flex items-center gap-2">
            <span className={cn("text-sm font-medium transition-colors", isAnnual ? "text-[#e8f0fe]" : "text-[#94a3b8]")}>Annual</span>
            {isAnnual && (
              <span className="inline-flex items-center rounded-full bg-[#10b981]/20 px-2 py-0.5 text-xs font-medium text-[#10b981]">
                Save 10%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* THREE TIER CARDS */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Tier 1 */}
        <div className="rounded-[10px] bg-[#162440] border border-[#1E3A5F] p-6 md:p-8 flex flex-col">
          <div className="mb-4">
            <span className="inline-flex items-center rounded-full bg-[#1E3A5F] px-3 py-1 text-xs font-medium text-[#e8f0fe]">
              Get started
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#e8f0fe]">Cloud AU</h2>
          <div className="mt-4 flex items-baseline text-[2.5rem] font-bold text-[#e8f0fe]">
            ${isAnnual ? '2,250' : '2,500'}
            <span className="ml-1 text-lg font-medium text-[#94a3b8]">/mo</span>
          </div>
          <p className="text-sm text-[#94a3b8] mt-1">ex GST (+ 10% GST)</p>
          <p className="mt-6 text-sm text-[#94a3b8] h-10">
            Data hosted in AWS Sydney. Fully isolated. Australian jurisdiction.
          </p>
          <ul className="mt-8 space-y-4 flex-1">
            {[
              'Up to 20 users',
              'All AI features included',
              'Data stored in AWS ap-southeast-2 (Sydney)',
              'Australian Privacy Act compliant',
              'Contract generation, analysis & comparison',
              'Clause library',
              'Email support'
            ].map((feature, i) => (
              <li key={i} className="flex gap-3">
                <Check className="h-5 w-5 text-[#10b981] flex-shrink-0" />
                <span className="text-sm text-[#e8f0fe]">{feature}</span>
              </li>
            ))}
          </ul>
          <button className="mt-8 w-full rounded-[6px] border border-[#1E3A5F] bg-transparent py-2.5 px-4 text-sm font-medium text-[#e8f0fe] hover:bg-[#1E3A5F] transition-colors">
            Start 90-day pilot
          </button>
        </div>

        {/* Tier 2 */}
        <div className="rounded-[10px] bg-[#162440] border-2 border-[#2563eb] p-6 md:p-8 flex flex-col relative shadow-[0_0_30px_rgba(37,99,235,0.15)]">
          <div className="absolute top-0 right-6 -translate-y-1/2">
            <span className="inline-flex items-center rounded-full bg-[#2563eb] px-3 py-1 text-xs font-medium text-white shadow-sm">
              Most popular
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#e8f0fe] mt-2">Private Cloud AU</h2>
          <div className="mt-4 flex items-baseline text-[2.5rem] font-bold text-[#e8f0fe]">
            ${isAnnual ? '7,200' : '8,000'}
            <span className="ml-1 text-lg font-medium text-[#94a3b8]">/mo</span>
          </div>
          <p className="text-sm text-[#94a3b8] mt-1">ex GST (+ 10% GST)</p>
          <p className="mt-6 text-sm text-[#94a3b8] h-10">
            Your own dedicated instance. Bring your own AI key. Zero data sharing.
          </p>
          <ul className="mt-8 space-y-4 flex-1">
            {[
              'Everything in Cloud AU',
              'Unlimited users',
              'Dedicated private instance — no shared infrastructure',
              'Bring your own LLM key (Claude, Azure OpenAI, or Llama)',
              'CLOUD Act protected — non-US entity',
              'Compliance documentation included',
              'Priority support (4h response)',
              'Custom Australian legal templates'
            ].map((feature, i) => (
              <li key={i} className="flex gap-3">
                <Check className="h-5 w-5 text-[#10b981] flex-shrink-0" />
                <span className="text-sm text-[#e8f0fe]">{feature}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <button className="w-full rounded-[6px] bg-[#2563eb] py-2.5 px-4 text-sm font-medium text-white hover:bg-[#2563eb]/90 transition-colors shadow-sm">
              Start 90-day pilot
            </button>
            <p className="mt-3 text-center text-xs text-[#94a3b8]">
              Pilot includes full setup + team training
            </p>
          </div>
        </div>

        {/* Tier 3 */}
        <div className="rounded-[10px] bg-[#162440] border border-[#1E3A5F] p-6 md:p-8 flex flex-col">
          <div className="mb-4">
            <span className="inline-flex items-center rounded-full bg-[#1E3A5F] px-3 py-1 text-xs font-medium text-[#e8f0fe]">
              Enterprise
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#e8f0fe]">On-Premise</h2>
          <div className="mt-4 flex items-baseline text-[2.5rem] font-bold text-[#e8f0fe]">
            ${isAnnual ? '31,500' : '35,000'}
            <span className="ml-1 text-lg font-medium text-[#94a3b8]">/mo</span>
          </div>
          <p className="text-sm text-[#94a3b8] mt-1">ex GST (+ 10% GST)</p>
          <p className="text-sm font-medium text-[#2563eb] mt-1">+ AUD $50,000 one-time setup</p>
          <p className="mt-6 text-sm text-[#94a3b8] h-10">
            Runs entirely on your servers. Air-gapped option available. Government-grade.
          </p>
          <ul className="mt-8 space-y-4 flex-1">
            {[
              'Everything in Private Cloud',
              'Runs on your own hardware — zero cloud',
              'Air-gapped deployment available',
              'Local LLM only (Llama, Mistral — no external calls)',
              'Full source code audit rights',
              'Dedicated DevOps engineer (20h/mo)',
              '24/7 SLA with 2h response time',
              'Government and Big 8 firm ready'
            ].map((feature, i) => (
              <li key={i} className="flex gap-3">
                <Check className="h-5 w-5 text-[#10b981] flex-shrink-0" />
                <span className="text-sm text-[#e8f0fe]">{feature}</span>
              </li>
            ))}
          </ul>
          <button className="mt-8 w-full rounded-[6px] border border-[#1E3A5F] bg-transparent py-2.5 px-4 text-sm font-medium text-[#e8f0fe] hover:bg-[#1E3A5F] transition-colors">
            Contact us
          </button>
        </div>
      </div>

      {/* TRUST BADGES ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Shield, text: 'Data never leaves Australia' },
          { icon: Scale, text: 'Privacy Act 2024 compliant' },
          { icon: Lock, text: 'CLOUD Act protected' },
          { icon: FileText, text: 'Legal professional privilege preserved' },
        ].map((badge, i) => (
          <div key={i} className="flex flex-col items-center justify-center p-4 rounded-[10px] bg-[#162440] border border-[#1E3A5F] text-center gap-3">
            <badge.icon className="h-6 w-6 text-[#2563eb]" />
            <span className="text-sm font-medium text-[#e8f0fe]">{badge.text}</span>
          </div>
        ))}
      </div>

      {/* FEATURE COMPARISON TABLE */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-[#e8f0fe] text-center">Compare plans</h3>
        <div className="overflow-x-auto rounded-[10px] border border-[#1E3A5F] bg-[#162440]">
          <table className="w-full text-left text-sm text-[#e8f0fe]">
            <thead className="border-b border-[#1E3A5F] bg-[#0D1B2E]">
              <tr>
                <th className="px-6 py-4 font-medium text-[#94a3b8]">Feature</th>
                <th className="px-6 py-4 font-medium text-[#94a3b8]">Cloud AU</th>
                <th className="px-6 py-4 font-medium text-[#94a3b8]">Private Cloud</th>
                <th className="px-6 py-4 font-medium text-[#94a3b8]">On-Premise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E3A5F]">
              {[
                { feature: 'Users', t1: 'Up to 20', t2: 'Unlimited', t3: 'Unlimited' },
                { feature: 'Data location', t1: 'AWS Sydney', t2: 'Dedicated AU', t3: 'Your servers' },
                { feature: 'LLM provider', t1: 'Claude (included)', t2: 'Your choice', t3: 'Local only' },
                { feature: 'AI calls/month', t1: '5,000', t2: 'Unlimited', t3: 'Unlimited' },
                { feature: 'Dedicated instance', t1: false, t2: true, t3: true },
                { feature: 'Bring your own API key', t1: false, t2: true, t3: true },
                { feature: 'Air-gapped option', t1: false, t2: false, t3: true },
                { feature: 'Compliance docs', t1: 'Basic', t2: 'Full', t3: 'Full + audit' },
                { feature: 'Support', t1: 'Email', t2: '4h response', t3: '24/7 SLA' },
                { feature: 'Setup fee', t1: 'None', t2: 'None', t3: 'AUD $50,000' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-[#1E3A5F]/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{row.feature}</td>
                  <td className="px-6 py-4">
                    {typeof row.t1 === 'boolean' ? (
                      row.t1 ? <Check className="h-5 w-5 text-[#10b981]" /> : <X className="h-5 w-5 text-[#475569]" />
                    ) : (
                      row.t1
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {typeof row.t2 === 'boolean' ? (
                      row.t2 ? <Check className="h-5 w-5 text-[#10b981]" /> : <X className="h-5 w-5 text-[#475569]" />
                    ) : (
                      row.t2
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {typeof row.t3 === 'boolean' ? (
                      row.t3 ? <Check className="h-5 w-5 text-[#10b981]" /> : <X className="h-5 w-5 text-[#475569]" />
                    ) : (
                      row.t3
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="max-w-3xl mx-auto space-y-6 pb-16">
        <h3 className="text-2xl font-bold text-[#e8f0fe] text-center mb-8">Frequently asked questions</h3>
        <div className="space-y-4">
          {[
            {
              q: 'Can I really use AI on confidential client files?',
              a: 'Yes — because the AI runs inside your infrastructure. No client data is ever sent to a third-party AI provider. For Tier 2 and Tier 3, your LLM key connects directly from your private instance. There is no external transmission.'
            },
            {
              q: 'What happens to my data if I cancel?',
              a: 'You receive a full export of all contracts, analyses, and clause libraries within 48 hours. All data is then permanently deleted from our systems within 7 days, with a signed deletion certificate.'
            },
            {
              q: 'Which AI models are supported?',
              a: 'Claude (Anthropic), GPT-4 via Azure OpenAI, Llama 3 and Mistral (local/on-premise), and Gemini via Google Vertex. You plug in your own API key — we never see it.'
            },
            {
              q: 'Is this compliant with the Australian Privacy Act 2024?',
              a: 'Yes. Because data never crosses an international border, APP 8 (cross-border disclosure) does not apply. You remain the data controller at all times. We provide compliance documentation for your firm\'s risk committee.'
            }
          ].map((faq, i) => (
            <div key={i} className="rounded-[10px] border border-[#1E3A5F] bg-[#162440] overflow-hidden">
              <button
                onClick={() => toggleFaq(i)}
                className="w-full flex items-center justify-between p-4 text-left focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-inset"
              >
                <span className="font-medium text-[#e8f0fe]">{faq.q}</span>
                {openFaq === i ? (
                  <ChevronUp className="h-5 w-5 text-[#94a3b8] flex-shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-[#94a3b8] flex-shrink-0 ml-4" />
                )}
              </button>
              <div
                className={cn(
                  "px-4 pb-4 text-sm text-[#94a3b8] transition-all duration-200 ease-in-out",
                  openFaq === i ? "block" : "hidden"
                )}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
