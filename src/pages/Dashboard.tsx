import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Wand2, Search, Filter, TrendingUp, FileText, Clock, Shield, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RiskBadge } from '@/components/ui/risk-badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useContracts } from '@/hooks/useContracts'
import { formatCurrency, formatDate } from '@/lib/utils'
import type { ContractStatus, ContractType, RiskLevel } from '@/types'
import { cn } from '@/lib/utils'

const statusConfig: Record<ContractStatus, { label: string; variant: 'success' | 'warning' | 'primary' | 'gray' | 'danger' }> = {
  draft: { label: 'Draft', variant: 'gray' },
  review: { label: 'Review', variant: 'warning' },
  approved: { label: 'Approved', variant: 'primary' },
  active: { label: 'Active', variant: 'success' },
  archived: { label: 'Archived', variant: 'gray' },
}

const typeLabels: Record<ContractType, string> = {
  service_agreement: 'Service Agreement',
  nda: 'NDA',
  employment: 'Employment',
  software_license: 'Software License',
  vendor: 'Vendor Agreement',
  partnership: 'Partnership',
}

const activityFeed = [
  { id: 1, action: 'Contract approved', target: 'GlobalTech Software License', time: '2 min ago', color: '#10B981' },
  { id: 2, action: 'Risk analysis run on', target: 'Nexus Partnership Agreement', time: '15 min ago', color: '#2563EB' },
  { id: 3, action: 'Comment added to', target: 'Meridian Employment Contract', time: '1h ago', color: '#F59E0B' },
  { id: 4, action: 'Contract shared', target: 'TechStart NDA', time: '3h ago', color: '#94A3B8' },
  { id: 5, action: 'New contract created', target: 'Quantum Analytics Service Agreement', time: '5h ago', color: '#2563EB' },
  { id: 6, action: 'Contract exported', target: 'BlueSky Vendor Agreement', time: '1d ago', color: '#94A3B8' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ContractStatus | ''>('')
  const [riskFilter, setRiskFilter] = useState<RiskLevel | ''>('')
  const [typeFilter, setTypeFilter] = useState<ContractType | ''>('')

  const { data: contracts, isLoading } = useContracts({
    search: search || undefined,
    status: statusFilter || undefined,
    riskLevel: riskFilter || undefined,
    type: typeFilter || undefined,
  })

  const allContracts = contracts ?? []
  const activeCount = allContracts.filter((c) => c.status === 'active').length
  const reviewCount = allContracts.filter((c) => c.status === 'review').length
  const avgRisk = allContracts.length
    ? Math.round(allContracts.reduce((a, c) => a + c.riskScore, 0) / allContracts.length)
    : 0

  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex-1 p-6 overflow-auto space-y-6">

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Active Contracts',
              value: isLoading ? '--' : String(activeCount),
              icon: FileText,
              color: '#2563EB',
              change: '+2 this month',
            },
            {
              title: 'Pending Review',
              value: isLoading ? '--' : String(reviewCount),
              icon: Clock,
              color: '#F59E0B',
              change: '1 overdue',
            },
            {
              title: 'Avg Risk Score',
              value: isLoading ? '--' : String(avgRisk),
              icon: Shield,
              color: avgRisk < 35 ? '#10B981' : avgRisk < 65 ? '#F59E0B' : '#EF4444',
              change: 'Across all contracts',
            },
            {
              title: 'Hours Saved',
              value: '142',
              icon: TrendingUp,
              color: '#10B981',
              change: '+18 this week',
            },
          ].map(({ title, value, icon: Icon, color, change }) => (
            <Card key={title}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-[#94A3B8] font-medium">{title}</p>
                    {isLoading ? (
                      <Skeleton className="h-8 w-16 mt-1" />
                    ) : (
                      <p className="text-2xl font-bold text-[#F1F5F9] mt-1">{value}</p>
                    )}
                    <p className="text-xs text-[#94A3B8] mt-1">{change}</p>
                  </div>
                  <div
                    className="h-9 w-9 rounded-[8px] flex items-center justify-center"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <Icon className="h-4.5 w-4.5" style={{ color, width: 18, height: 18 }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contracts table */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <CardTitle>Contracts</CardTitle>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
                  <input
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-8 pl-8 pr-3 w-48 rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] text-sm text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>

                {/* Filters */}
                <div className="flex items-center gap-1">
                  <Filter className="h-3.5 w-3.5 text-[#94A3B8]" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as ContractStatus | '')}
                    className="h-8 px-2 rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] text-xs text-[#94A3B8] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                  >
                    <option value="">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="review">Review</option>
                    <option value="approved">Approved</option>
                    <option value="active">Active</option>
                    <option value="archived">Archived</option>
                  </select>
                  <select
                    value={riskFilter}
                    onChange={(e) => setRiskFilter(e.target.value as RiskLevel | '')}
                    className="h-8 px-2 rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] text-xs text-[#94A3B8] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                  >
                    <option value="">All Risk</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <Button size="sm" onClick={() => navigate('/generator')}>
                  <Wand2 className="h-3.5 w-3.5" />
                  Generate
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 space-y-3">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : allContracts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <FileText className="h-12 w-12 text-[#1E3A5F] mb-3" />
                <p className="text-[#F1F5F9] font-medium">No contracts found</p>
                <p className="text-sm text-[#94A3B8] mt-1">Create your first contract with AI</p>
                <Button className="mt-4" onClick={() => navigate('/generator')}>
                  <Wand2 className="h-4 w-4" />
                  Generate Contract
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#1E3A5F]">
                      {['Title', 'Client', 'Type', 'Status', 'Risk', 'Value', 'Last Modified'].map((h) => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-medium text-[#94A3B8] whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                      <th className="px-4 py-3" />
                    </tr>
                  </thead>
                  <tbody>
                    {allContracts.map((contract) => {
                      const status = statusConfig[contract.status]
                      return (
                        <tr
                          key={contract.id}
                          onClick={() => navigate(`/editor/${contract.id}`)}
                          className="border-b border-[#1E3A5F]/50 hover:bg-[#1E3A5F]/20 cursor-pointer transition-colors group"
                        >
                          <td className="px-4 py-3">
                            <span className="text-sm font-medium text-[#F1F5F9] group-hover:text-[#2563EB] transition-colors line-clamp-1">
                              {contract.title}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-[#94A3B8] whitespace-nowrap">{contract.client}</td>
                          <td className="px-4 py-3">
                            <span className="text-xs text-[#94A3B8] whitespace-nowrap">{typeLabels[contract.type]}</span>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant={status.variant}>{status.label}</Badge>
                          </td>
                          <td className="px-4 py-3">
                            <RiskBadge level={contract.riskLevel} />
                          </td>
                          <td className="px-4 py-3 text-sm text-[#94A3B8] whitespace-nowrap">
                            {contract.value > 0 ? formatCurrency(contract.value) : '—'}
                          </td>
                          <td className="px-4 py-3 text-xs text-[#94A3B8] whitespace-nowrap">
                            {formatDate(contract.updatedAt, 'MMM d, yy')}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="h-7 w-7 rounded-[6px] flex items-center justify-center text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9] transition-colors opacity-0 group-hover:opacity-100"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Activity Feed */}
      <div className="hidden xl:flex flex-col w-72 border-l border-[#1E3A5F] bg-[#162440] p-4 overflow-y-auto">
        <h3 className="text-sm font-semibold text-[#F1F5F9] mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {activityFeed.map((item) => (
            <div key={item.id} className="flex gap-3">
              <div
                className="h-2 w-2 rounded-full mt-1.5 flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <div>
                <p className="text-xs text-[#94A3B8]">
                  {item.action}{' '}
                  <span className="text-[#F1F5F9] font-medium">{item.target}</span>
                </p>
                <p className="text-xs text-[#94A3B8]/60 mt-0.5">{item.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#1E3A5F]">
          <h3 className="text-sm font-semibold text-[#F1F5F9] mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              onClick={() => navigate('/generator')}
            >
              <Wand2 className="h-3.5 w-3.5" />
              Generate Contract
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              onClick={() => navigate('/compare')}
            >
              <FileText className="h-3.5 w-3.5" />
              Compare Versions
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
