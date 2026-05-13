export type ContractStatus = 'draft' | 'review' | 'approved' | 'active' | 'archived'
export type RiskLevel = 'low' | 'medium' | 'high'
export type UserRole = 'partner' | 'associate' | 'paralegal' | 'in-house' | 'other'
export type ContractType =
  | 'service_agreement'
  | 'nda'
  | 'employment'
  | 'software_license'
  | 'vendor'
  | 'partnership'

export interface Profile {
  id: string
  email: string
  fullName: string
  firmName: string
  role: UserRole
  avatarUrl?: string
  createdAt: string
}

export interface Contract {
  id: string
  title: string
  client: string
  type: ContractType
  status: ContractStatus
  riskLevel: RiskLevel
  riskScore: number
  value: number
  content: string
  jurisdiction: string
  createdAt: string
  updatedAt: string
  createdBy: string
  collaborators: string[]
  wordCount: number
}

export interface AIAnalysis {
  riskScore: number
  summary: string
  issues: Array<{
    severity: RiskLevel
    category: string
    description: string
  }>
  scores: {
    liability: number
    payment: number
    ip: number
    termination: number
  }
}

export interface Clause {
  id: string
  title: string
  category: string
  content: string
  description: string
  tags: string[]
  isFavorite: boolean
}

export interface Comment {
  id: string
  contractId: string
  userId: string
  userFullName: string
  userAvatarUrl?: string
  content: string
  selection?: string
  resolved: boolean
  createdAt: string
}

export interface ActivityItem {
  id: string
  type: 'created' | 'updated' | 'shared' | 'signed' | 'commented' | 'exported'
  contractTitle: string
  contractId: string
  userFullName: string
  timestamp: string
}
