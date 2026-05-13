import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Contract, ContractStatus, RiskLevel, ContractType } from '@/types'

// Mock data
const MOCK_CONTRACTS: Contract[] = [
  {
    id: '1',
    title: 'Acme Corp Service Agreement',
    client: 'Acme Corporation',
    type: 'service_agreement',
    status: 'active',
    riskLevel: 'low',
    riskScore: 22,
    value: 250000,
    content: 'SERVICE AGREEMENT\n\nThis Service Agreement ("Agreement") is entered into as of January 15, 2025...',
    jurisdiction: 'New York',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-03-20T14:30:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1', 'mock-user-2'],
    wordCount: 3200,
  },
  {
    id: '2',
    title: 'TechStart NDA',
    client: 'TechStart Inc.',
    type: 'nda',
    status: 'review',
    riskLevel: 'medium',
    riskScore: 55,
    value: 0,
    content: 'NON-DISCLOSURE AGREEMENT\n\nThis Non-Disclosure Agreement ("Agreement") is made as of February 1, 2025...',
    jurisdiction: 'California',
    createdAt: '2025-02-01T09:00:00Z',
    updatedAt: '2025-04-10T11:00:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1'],
    wordCount: 1800,
  },
  {
    id: '3',
    title: 'GlobalTech Software License',
    client: 'GlobalTech Solutions',
    type: 'software_license',
    status: 'approved',
    riskLevel: 'low',
    riskScore: 18,
    value: 120000,
    content: 'SOFTWARE LICENSE AGREEMENT\n\nThis Software License Agreement is entered into as of March 5, 2025...',
    jurisdiction: 'Delaware',
    createdAt: '2025-03-05T08:00:00Z',
    updatedAt: '2025-04-05T16:45:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1', 'mock-user-3'],
    wordCount: 4100,
  },
  {
    id: '4',
    title: 'Meridian Employment Contract',
    client: 'Meridian Financial Group',
    type: 'employment',
    status: 'draft',
    riskLevel: 'high',
    riskScore: 78,
    value: 180000,
    content: 'EMPLOYMENT AGREEMENT\n\nThis Employment Agreement ("Agreement") is entered into as of April 1, 2025...',
    jurisdiction: 'New York',
    createdAt: '2025-04-01T12:00:00Z',
    updatedAt: '2025-04-18T09:15:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1'],
    wordCount: 2600,
  },
  {
    id: '5',
    title: 'BlueSky Vendor Agreement',
    client: 'BlueSky Logistics',
    type: 'vendor',
    status: 'active',
    riskLevel: 'medium',
    riskScore: 44,
    value: 75000,
    content: 'VENDOR AGREEMENT\n\nThis Vendor Agreement ("Agreement") is entered into as of January 20, 2025...',
    jurisdiction: 'California',
    createdAt: '2025-01-20T14:00:00Z',
    updatedAt: '2025-03-15T10:30:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1', 'mock-user-2', 'mock-user-4'],
    wordCount: 2900,
  },
  {
    id: '6',
    title: 'Nexus Partnership Agreement',
    client: 'Nexus Ventures',
    type: 'partnership',
    status: 'review',
    riskLevel: 'high',
    riskScore: 82,
    value: 500000,
    content: 'PARTNERSHIP AGREEMENT\n\nThis Partnership Agreement ("Agreement") is made and entered into as of February 15, 2025...',
    jurisdiction: 'Delaware',
    createdAt: '2025-02-15T11:00:00Z',
    updatedAt: '2025-04-19T13:00:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1', 'mock-user-3'],
    wordCount: 5200,
  },
  {
    id: '7',
    title: 'Sunrise Media NDA',
    client: 'Sunrise Media Group',
    type: 'nda',
    status: 'archived',
    riskLevel: 'low',
    riskScore: 15,
    value: 0,
    content: 'NON-DISCLOSURE AGREEMENT\n\nThis Non-Disclosure Agreement is entered into as of November 10, 2024...',
    jurisdiction: 'England & Wales',
    createdAt: '2024-11-10T09:30:00Z',
    updatedAt: '2025-01-05T14:00:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1'],
    wordCount: 1600,
  },
  {
    id: '8',
    title: 'Quantum Analytics Service Agreement',
    client: 'Quantum Analytics Ltd.',
    type: 'service_agreement',
    status: 'active',
    riskLevel: 'medium',
    riskScore: 51,
    value: 340000,
    content: 'SERVICE AGREEMENT\n\nThis Service Agreement is entered into as of March 1, 2025...',
    jurisdiction: 'Singapore',
    createdAt: '2025-03-01T10:00:00Z',
    updatedAt: '2025-04-12T16:00:00Z',
    createdBy: 'mock-user-1',
    collaborators: ['mock-user-1', 'mock-user-2'],
    wordCount: 3800,
  },
]

let contractsStore = [...MOCK_CONTRACTS]

export function useContracts(filters?: {
  status?: ContractStatus
  riskLevel?: RiskLevel
  type?: ContractType
  search?: string
}) {
  return useQuery({
    queryKey: ['contracts', filters],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 600))
      let result = [...contractsStore]
      if (filters?.status) result = result.filter((c) => c.status === filters.status)
      if (filters?.riskLevel) result = result.filter((c) => c.riskLevel === filters.riskLevel)
      if (filters?.type) result = result.filter((c) => c.type === filters.type)
      if (filters?.search) {
        const q = filters.search.toLowerCase()
        result = result.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.client.toLowerCase().includes(q)
        )
      }
      return result
    },
  })
}

export function useContract(id: string) {
  return useQuery({
    queryKey: ['contract', id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400))
      return contractsStore.find((c) => c.id === id) ?? null
    },
    enabled: !!id,
  })
}

export function useCreateContract() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Contract>): Promise<Contract> => {
      await new Promise((r) => setTimeout(r, 500))
      const newContract: Contract = {
        id: String(Date.now()),
        title: data.title ?? 'Untitled Contract',
        client: data.client ?? 'Unknown Client',
        type: data.type ?? 'service_agreement',
        status: 'draft',
        riskLevel: 'medium',
        riskScore: 40,
        value: data.value ?? 0,
        content: data.content ?? '',
        jurisdiction: data.jurisdiction ?? 'New York',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'mock-user-1',
        collaborators: ['mock-user-1'],
        wordCount: data.content?.split(/\s+/).length ?? 0,
      }
      contractsStore = [newContract, ...contractsStore]
      return newContract
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}

export function useUpdateContract() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<Contract> & { id: string }): Promise<Contract> => {
      await new Promise((r) => setTimeout(r, 300))
      contractsStore = contractsStore.map((c) =>
        c.id === id ? { ...c, ...data, updatedAt: new Date().toISOString() } : c
      )
      return contractsStore.find((c) => c.id === id)!
    },
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ['contracts'] })
      qc.invalidateQueries({ queryKey: ['contract', variables.id] })
    },
  })
}

export function useDeleteContract() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await new Promise((r) => setTimeout(r, 300))
      contractsStore = contractsStore.filter((c) => c.id !== id)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}
