import { useState } from 'react'
import { Search, Star, StarOff, Wand2, Copy, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { Skeleton } from '@/components/ui/skeleton'
import { useClauses, useToggleFavoriteClause } from '@/hooks/useClauses'
import { useToast } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import type { Clause } from '@/types'

const CATEGORIES = ['All', 'Risk', 'IP', 'Finance', 'Operations', 'Legal', 'HR', 'Security', 'Compliance']

const categoryColors: Record<string, string> = {
  Risk: '#EF4444',
  IP: '#8B5CF6',
  Finance: '#10B981',
  Operations: '#2563EB',
  Legal: '#F59E0B',
  HR: '#EC4899',
  Security: '#06B6D4',
  Compliance: '#F97316',
}

export default function Clauses() {
  const { addToast } = useToast()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedClause, setSelectedClause] = useState<Clause | null>(null)
  const [customizeInstruction, setCustomizeInstruction] = useState('')
  const [customizing, setCustomizing] = useState(false)
  const [customizedText, setCustomizedText] = useState('')

  const { data: clauses, isLoading } = useClauses(search || undefined)
  const toggleFavorite = useToggleFavoriteClause()

  const filteredClauses = (clauses ?? []).filter(
    (c) => selectedCategory === 'All' || c.category === selectedCategory
  )

  const handleCustomize = async () => {
    if (!customizeInstruction.trim()) {
      addToast('Please describe how to customize the clause.', 'warning')
      return
    }
    setCustomizing(true)
    await new Promise((r) => setTimeout(r, 2000))

    // Mock customization
    const mockResult = `${selectedClause?.content}\n\n[CUSTOMIZED PER INSTRUCTION: "${customizeInstruction}" — The above clause has been tailored to reflect the specific requirements indicated. Key modifications include adjusted thresholds, modified notice periods, and updated party designations consistent with your instructions. Please review carefully before inserting into the final agreement.]`
    setCustomizedText(mockResult)
    setCustomizing(false)
    addToast('Clause customized successfully!', 'success')
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    addToast('Clause copied to clipboard!', 'success')
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* LEFT — Clause list */}
      <div className="w-72 flex-shrink-0 border-r border-[#1E3A5F] bg-[#162440] flex flex-col">
        {/* Search */}
        <div className="p-3 border-b border-[#1E3A5F]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Search clauses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] text-sm text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Category filter */}
        <div className="p-3 border-b border-[#1E3A5F] flex flex-wrap gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-2.5 py-1 rounded-[999px] text-xs font-medium transition-all',
                selectedCategory === cat
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-[#0D1B2E] text-[#94A3B8] hover:text-[#F1F5F9] border border-[#1E3A5F]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clause list */}
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="p-3 space-y-2">
              {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-14" />)}
            </div>
          ) : filteredClauses.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#94A3B8]">No clauses found</div>
          ) : (
            filteredClauses.map((clause) => {
              const color = categoryColors[clause.category] || '#94A3B8'
              return (
                <button
                  key={clause.id}
                  onClick={() => {
                    setSelectedClause(clause)
                    setCustomizedText('')
                    setCustomizeInstruction('')
                  }}
                  className={cn(
                    'w-full text-left px-3 py-3 border-b border-[#1E3A5F]/50 hover:bg-[#1E3A5F]/30 transition-colors flex items-start gap-2',
                    selectedClause?.id === clause.id && 'bg-[#2563EB]/10 border-l-2 border-l-[#2563EB]'
                  )}
                >
                  <div
                    className="h-1.5 w-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      'text-xs font-medium truncate',
                      selectedClause?.id === clause.id ? 'text-[#F1F5F9]' : 'text-[#94A3B8]'
                    )}>
                      {clause.title}
                    </p>
                    <p className="text-xs text-[#94A3B8]/60 mt-0.5">{clause.category}</p>
                  </div>
                  {clause.isFavorite && <Star className="h-3 w-3 text-[#F59E0B] flex-shrink-0 mt-0.5" />}
                </button>
              )
            })
          )}
        </div>

        <div className="p-3 border-t border-[#1E3A5F]">
          <p className="text-xs text-[#94A3B8] text-center">{filteredClauses.length} clauses</p>
        </div>
      </div>

      {/* RIGHT — Clause detail */}
      <div className="flex-1 overflow-y-auto">
        {!selectedClause ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-12">
            <div className="h-16 w-16 rounded-[12px] bg-[#1E3A5F] flex items-center justify-center mb-4">
              <Search className="h-8 w-8 text-[#94A3B8]" />
            </div>
            <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2">Select a clause</h3>
            <p className="text-sm text-[#94A3B8] max-w-sm">
              Browse the library on the left and click any clause to view, customize, or insert it.
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-6 max-w-3xl">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    className="text-xs"
                    style={{
                      backgroundColor: `${categoryColors[selectedClause.category] || '#94A3B8'}20`,
                      color: categoryColors[selectedClause.category] || '#94A3B8',
                      borderColor: `${categoryColors[selectedClause.category] || '#94A3B8'}30`,
                    }}
                  >
                    {selectedClause.category}
                  </Badge>
                  {selectedClause.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs text-[#94A3B8] bg-[#1E3A5F] px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-xl font-bold text-[#F1F5F9]">{selectedClause.title}</h2>
                <p className="text-sm text-[#94A3B8] mt-1">{selectedClause.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    toggleFavorite.mutate(selectedClause.id)
                    setSelectedClause({ ...selectedClause, isFavorite: !selectedClause.isFavorite })
                  }}
                  className="h-9 w-9 rounded-[8px] border border-[#1E3A5F] flex items-center justify-center hover:bg-[#1E3A5F] transition-colors"
                  title={selectedClause.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {selectedClause.isFavorite ? (
                    <Star className="h-4 w-4 text-[#F59E0B]" />
                  ) : (
                    <StarOff className="h-4 w-4 text-[#94A3B8]" />
                  )}
                </button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(customizedText || selectedClause.content)}
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </Button>
                <Button size="sm">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Insert to Contract
                </Button>
              </div>
            </div>

            {/* Clause text */}
            <div className="rounded-[8px] border border-[#1E3A5F] bg-white p-6">
              <p className="text-sm leading-relaxed" style={{ fontFamily: 'Georgia, serif', color: '#1e293b' }}>
                {customizedText || selectedClause.content}
              </p>
            </div>

            {/* Customize with AI */}
            <div className="rounded-[12px] border border-[#1E3A5F] bg-[#162440] p-5 space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-[6px] bg-[#2563EB]/20 flex items-center justify-center">
                  <Wand2 className="h-3.5 w-3.5 text-[#2563EB]" />
                </div>
                <h3 className="text-sm font-semibold text-[#F1F5F9]">Customize with AI</h3>
              </div>
              <p className="text-xs text-[#94A3B8]">
                Describe how you'd like to modify this clause. AI will adapt it while preserving legal soundness.
              </p>
              <textarea
                value={customizeInstruction}
                onChange={(e) => setCustomizeInstruction(e.target.value)}
                placeholder="e.g., Change liability cap to $1M, adjust notice period to 45 days, make it more favorable to the client..."
                rows={3}
                className="w-full rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] px-3 py-2 text-sm text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none"
              />
              {customizing ? (
                <div className="flex justify-center py-2">
                  <Spinner label="Customizing clause..." />
                </div>
              ) : (
                <Button onClick={handleCustomize} className="w-full" disabled={customizing}>
                  <Wand2 className="h-4 w-4" />
                  Customize Clause
                </Button>
              )}
              {customizedText && (
                <div className="flex items-center gap-2 p-2 rounded-[6px] bg-[#10B981]/10 border border-[#10B981]/20">
                  <CheckCircle className="h-4 w-4 text-[#10B981]" />
                  <span className="text-xs text-[#10B981]">Clause customized — review above and insert when ready.</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
