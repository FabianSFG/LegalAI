import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Clause } from '@/types'

const MOCK_CLAUSES: Clause[] = [
  {
    id: 'c1',
    title: 'Limitation of Liability',
    category: 'Risk',
    content: `IN NO EVENT SHALL EITHER PARTY BE LIABLE TO THE OTHER FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO DAMAGES FOR LOSS OF PROFITS, GOODWILL, USE, DATA, OR OTHER INTANGIBLE LOSSES, REGARDLESS OF THE CAUSE OF ACTION OR THE THEORY OF LIABILITY, EVEN IF SUCH PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. IN NO EVENT SHALL EITHER PARTY'S TOTAL LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT EXCEED THE TOTAL AMOUNTS PAID OR PAYABLE BY CLIENT TO SERVICE PROVIDER UNDER THIS AGREEMENT DURING THE TWELVE (12) MONTH PERIOD PRECEDING THE CLAIM.`,
    description: 'Caps liability to amounts paid in the preceding 12 months.',
    tags: ['liability', 'risk', 'cap'],
    isFavorite: true,
  },
  {
    id: 'c2',
    title: 'Indemnification',
    category: 'Risk',
    content: `Each party ("Indemnifying Party") shall defend, indemnify, and hold harmless the other party and its officers, directors, employees, agents, and successors ("Indemnified Party") from and against any and all claims, losses, liabilities, damages, costs, and expenses (including reasonable attorneys' fees) arising from or related to: (a) any breach by the Indemnifying Party of its representations, warranties, or obligations under this Agreement; (b) any negligence or willful misconduct by the Indemnifying Party or its agents; or (c) any infringement by the Indemnifying Party of any third-party intellectual property rights.`,
    description: 'Mutual indemnification for breach, negligence, and IP infringement.',
    tags: ['indemnification', 'liability', 'mutual'],
    isFavorite: false,
  },
  {
    id: 'c3',
    title: 'Intellectual Property Ownership',
    category: 'IP',
    content: `All intellectual property, inventions, discoveries, improvements, works of authorship, and other creative works developed by Service Provider in connection with the Services ("Work Product") shall be owned exclusively by Client upon full payment of all applicable fees. Service Provider hereby assigns and agrees to assign to Client all right, title, and interest in and to the Work Product, including all patent, copyright, trademark, trade secret, and other intellectual property rights therein. Service Provider retains no rights in the Work Product and agrees to execute any documents necessary to perfect such assignment.`,
    description: 'Client owns all work product upon full payment.',
    tags: ['IP', 'ownership', 'assignment', 'copyright'],
    isFavorite: true,
  },
  {
    id: 'c4',
    title: 'Confidentiality',
    category: 'Risk',
    content: `Each party agrees to maintain in strict confidence all Confidential Information of the other party and not to disclose such Confidential Information to any third party without the prior written consent of the disclosing party. Each party agrees to use the Confidential Information of the other party solely for the purpose of performing its obligations under this Agreement. The obligations of confidentiality under this Agreement shall survive the termination or expiration of this Agreement for a period of five (5) years. "Confidential Information" means any non-public information that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information and the circumstances of disclosure.`,
    description: '5-year confidentiality obligation with standard carve-outs.',
    tags: ['confidentiality', 'NDA', 'trade secrets'],
    isFavorite: false,
  },
  {
    id: 'c5',
    title: 'Payment Terms',
    category: 'Finance',
    content: `Client shall pay all invoices within thirty (30) days of the invoice date. Any undisputed amounts not paid when due shall bear interest at the rate of one and one-half percent (1.5%) per month, or the maximum rate permitted by applicable law, whichever is less. Client shall reimburse Service Provider for all reasonable and documented out-of-pocket expenses incurred in connection with the Services. All fees are exclusive of applicable taxes, which shall be the responsibility of Client.`,
    description: 'Net-30 payment with 1.5% monthly late fee.',
    tags: ['payment', 'invoice', 'late fees', 'expenses'],
    isFavorite: true,
  },
  {
    id: 'c6',
    title: 'Termination for Convenience',
    category: 'Legal',
    content: `Either party may terminate this Agreement for any reason or no reason upon thirty (30) days' prior written notice to the other party. In the event of termination by Client for convenience, Client shall pay Service Provider for all Services performed and expenses incurred through the effective date of termination, plus a termination fee equal to fifteen percent (15%) of the fees that would have been payable for the remainder of the then-current term. In the event of termination by Service Provider for convenience, Service Provider shall refund to Client any prepaid fees for Services not yet rendered.`,
    description: 'Either party may terminate with 30 days notice; termination fees apply.',
    tags: ['termination', 'convenience', 'notice'],
    isFavorite: false,
  },
  {
    id: 'c7',
    title: 'Force Majeure',
    category: 'Operations',
    content: `Neither party shall be liable to the other for any delay or failure to perform its obligations under this Agreement to the extent such delay or failure is caused by circumstances beyond such party's reasonable control, including without limitation acts of God, natural disasters, pandemics, government actions, war, terrorism, labor disputes, power outages, or internet service failures ("Force Majeure Event"). The party affected by a Force Majeure Event shall promptly notify the other party in writing and shall resume performance as soon as reasonably practicable. If a Force Majeure Event continues for more than sixty (60) days, either party may terminate this Agreement upon written notice without liability.`,
    description: 'Excuses performance for uncontrollable events with 60-day termination right.',
    tags: ['force majeure', 'risk', 'termination'],
    isFavorite: false,
  },
  {
    id: 'c8',
    title: 'Governing Law & Dispute Resolution',
    category: 'Legal',
    content: `This Agreement shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of laws principles. Any dispute, claim, or controversy arising out of or relating to this Agreement or the breach, termination, enforcement, interpretation, or validity thereof shall be settled by binding arbitration administered by the American Arbitration Association under its Commercial Arbitration Rules. The arbitration shall take place in New York, New York, and the proceedings shall be conducted in English. The award of the arbitrator shall be final and binding and may be entered in any court of competent jurisdiction.`,
    description: 'New York law, AAA arbitration, binding award.',
    tags: ['governing law', 'arbitration', 'dispute resolution'],
    isFavorite: true,
  },
  {
    id: 'c9',
    title: 'Non-Solicitation',
    category: 'HR',
    content: `During the term of this Agreement and for a period of twenty-four (24) months following the termination or expiration of this Agreement, neither party shall, directly or indirectly, solicit, recruit, or hire any employee, contractor, or consultant of the other party who was involved in the performance of the Services without the prior written consent of such other party. This restriction shall not apply to general public solicitations not targeted at the other party's personnel.`,
    description: '24-month mutual non-solicitation of employees and contractors.',
    tags: ['non-solicitation', 'HR', 'restrictive covenant'],
    isFavorite: false,
  },
  {
    id: 'c10',
    title: 'Data Protection & Privacy',
    category: 'Security',
    content: `Each party shall comply with all applicable data protection laws and regulations, including the General Data Protection Regulation (GDPR) where applicable, the California Consumer Privacy Act (CCPA), and all other applicable state and federal privacy laws. Service Provider shall implement and maintain appropriate technical and organizational measures to protect Personal Data against unauthorized access, disclosure, alteration, or destruction. Service Provider shall not process Personal Data except as instructed by Client and shall immediately notify Client of any actual or suspected breach of Personal Data within forty-eight (48) hours of becoming aware of such breach.`,
    description: 'GDPR/CCPA compliance with 48-hour breach notification.',
    tags: ['data protection', 'privacy', 'GDPR', 'CCPA', 'security'],
    isFavorite: true,
  },
  {
    id: 'c11',
    title: 'Warranty Disclaimer',
    category: 'Risk',
    content: `EXCEPT AS EXPRESSLY SET FORTH IN THIS AGREEMENT, NEITHER PARTY MAKES ANY REPRESENTATIONS OR WARRANTIES, EXPRESS OR IMPLIED, REGARDING THE SERVICES OR ANY OTHER SUBJECT MATTER OF THIS AGREEMENT, INCLUDING WITHOUT LIMITATION ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, OR NON-INFRINGEMENT. SERVICE PROVIDER DOES NOT WARRANT THAT THE SERVICES WILL BE ERROR-FREE, UNINTERRUPTED, OR FREE FROM HARMFUL COMPONENTS.`,
    description: 'Comprehensive warranty disclaimer excluding implied warranties.',
    tags: ['warranty', 'disclaimer', 'limitation'],
    isFavorite: false,
  },
  {
    id: 'c12',
    title: 'License Grant',
    category: 'IP',
    content: `Subject to the terms and conditions of this Agreement and timely payment of all fees, Service Provider hereby grants to Client a limited, non-exclusive, non-transferable, non-sublicensable license to use the Software during the Term solely for Client's internal business purposes. Client shall not: (a) copy, modify, or create derivative works of the Software; (b) reverse engineer, disassemble, or decompile the Software; (c) sell, resell, transfer, sublicense, or otherwise make the Software available to any third party; or (d) use the Software for any unlawful purpose.`,
    description: 'Limited internal-use license with standard restrictions.',
    tags: ['license', 'software', 'restrictions', 'IP'],
    isFavorite: false,
  },
  {
    id: 'c13',
    title: 'Change Order Process',
    category: 'Operations',
    content: `Any changes to the scope of Services, timeline, or fees must be requested in writing and approved by both parties through a signed Change Order. Service Provider shall provide Client with a written change order proposal within ten (10) business days of receiving a written change request. Such proposal shall include a description of the change, the impact on fees, timeline, and deliverables. Client shall approve or reject such proposal within five (5) business days. No change to this Agreement shall be binding unless set forth in a signed Change Order.`,
    description: 'Formal written change order process with 10/5 business day response windows.',
    tags: ['change order', 'scope', 'project management'],
    isFavorite: false,
  },
  {
    id: 'c14',
    title: 'Insurance Requirements',
    category: 'Risk',
    content: `Service Provider shall maintain, at its own expense throughout the term of this Agreement, the following insurance coverages: (a) Commercial General Liability insurance with minimum limits of $2,000,000 per occurrence and $5,000,000 in the aggregate; (b) Professional Liability (Errors & Omissions) insurance with minimum limits of $2,000,000 per claim; (c) Cyber Liability insurance with minimum limits of $1,000,000 per occurrence; and (d) Workers' Compensation insurance as required by applicable law. Service Provider shall name Client as an additional insured on such policies and provide certificates of insurance upon request.`,
    description: 'Comprehensive insurance requirements including cyber liability.',
    tags: ['insurance', 'liability', 'risk management'],
    isFavorite: false,
  },
  {
    id: 'c15',
    title: 'Non-Compete',
    category: 'HR',
    content: `During the term of this Agreement and for a period of twelve (12) months following its termination, the Restricted Party shall not, directly or indirectly, engage in, own, manage, operate, control, be employed by, provide services to, participate in, or be connected with any business or enterprise that competes with the Restricted Business in the Restricted Territory. "Restricted Business" means the business of [DESCRIBE BUSINESS]. "Restricted Territory" means [DESCRIBE TERRITORY]. The parties acknowledge that this restriction is reasonable and necessary to protect the legitimate business interests of the Protected Party.`,
    description: '12-month non-compete with defined territory and business scope.',
    tags: ['non-compete', 'restrictive covenant', 'HR', 'employment'],
    isFavorite: false,
  },
  {
    id: 'c16',
    title: 'SLA & Service Credits',
    category: 'Operations',
    content: `Service Provider shall use commercially reasonable efforts to ensure that the Software is available 99.9% of the time in any given calendar month ("Uptime Commitment"), excluding scheduled maintenance windows. In the event of failure to meet the Uptime Commitment, Client shall be entitled to service credits as follows: (a) 99.5% - 99.9% availability: 5% credit of monthly fees; (b) 99.0% - 99.5% availability: 10% credit of monthly fees; (c) Below 99.0% availability: 25% credit of monthly fees. Service credits shall be Client's sole and exclusive remedy for Service Provider's failure to meet the Uptime Commitment.`,
    description: '99.9% SLA with tiered service credits as sole remedy.',
    tags: ['SLA', 'uptime', 'service credits', 'operations'],
    isFavorite: true,
  },
  {
    id: 'c17',
    title: 'Assignment',
    category: 'Legal',
    content: `Neither party may assign or transfer this Agreement, or any of its rights or obligations hereunder, without the prior written consent of the other party, which consent shall not be unreasonably withheld, conditioned, or delayed; provided, however, that either party may assign this Agreement without consent to (a) an affiliate, (b) a successor entity in connection with a merger, acquisition, or sale of all or substantially all of its assets, or (c) any entity that acquires the business to which this Agreement relates. Any purported assignment in violation of this Section shall be null and void.`,
    description: 'Restricted assignment with carve-outs for affiliates and M&A.',
    tags: ['assignment', 'transfer', 'M&A'],
    isFavorite: false,
  },
  {
    id: 'c18',
    title: 'Audit Rights',
    category: 'Compliance',
    content: `Client shall have the right, upon at least thirty (30) days' prior written notice, to audit Service Provider's records, systems, and facilities to the extent necessary to verify Service Provider's compliance with its obligations under this Agreement, including without limitation data protection obligations, financial terms, and service level commitments. Audits shall be conducted during normal business hours and in a manner that minimizes disruption to Service Provider's operations. Client may engage an independent third-party auditor subject to reasonable confidentiality obligations. The costs of any audit shall be borne by Client unless the audit reveals a material breach by Service Provider.`,
    description: '30-day notice audit right with cost-shifting for material breach.',
    tags: ['audit', 'compliance', 'rights', 'verification'],
    isFavorite: false,
  },
  {
    id: 'c19',
    title: 'Entire Agreement & Amendments',
    category: 'Legal',
    content: `This Agreement, together with all exhibits, schedules, and attachments hereto, constitutes the entire agreement between the parties with respect to the subject matter hereof and supersedes all prior and contemporaneous negotiations, representations, warranties, and understandings of the parties with respect thereto. No amendment, modification, or waiver of any provision of this Agreement shall be effective unless in writing and signed by authorized representatives of both parties. No failure or delay by either party in exercising any right, power, or remedy shall operate as a waiver thereof.`,
    description: 'Entire agreement clause with written amendment requirement.',
    tags: ['entire agreement', 'integration', 'amendments', 'waiver'],
    isFavorite: false,
  },
  {
    id: 'c20',
    title: 'Regulatory Compliance',
    category: 'Compliance',
    content: `Each party shall comply with all applicable laws, regulations, rules, and governmental orders applicable to its performance under this Agreement, including without limitation: anti-corruption laws (including the U.S. Foreign Corrupt Practices Act and the UK Bribery Act); export control laws and regulations; anti-money laundering laws; and all applicable employment and labor laws. Service Provider shall promptly notify Client if Service Provider becomes aware of any violation or potential violation of applicable law in connection with the Services.`,
    description: 'Broad regulatory compliance including FCPA, UK Bribery Act, AML.',
    tags: ['compliance', 'regulatory', 'FCPA', 'anti-corruption'],
    isFavorite: false,
  },
]

let clausesStore = [...MOCK_CLAUSES]

export function useClauses(search?: string) {
  return useQuery({
    queryKey: ['clauses', search],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300))
      if (!search) return clausesStore
      const q = search.toLowerCase()
      return clausesStore.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.content.toLowerCase().includes(q)
      )
    },
  })
}

export function useClause(id: string) {
  return useQuery({
    queryKey: ['clause', id],
    queryFn: async () => {
      return clausesStore.find((c) => c.id === id) ?? null
    },
    enabled: !!id,
  })
}

export function useToggleFavoriteClause() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      clausesStore = clausesStore.map((c) =>
        c.id === id ? { ...c, isFavorite: !c.isFavorite } : c
      )
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['clauses'] })
    },
  })
}
