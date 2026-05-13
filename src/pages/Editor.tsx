import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Bold, Italic, Underline, Heading1, Heading2, List, Undo, Redo,
  Share2, Download, ChevronRight, ChevronLeft, Wand2, MessageSquare, Users,
  CheckCircle, AlertTriangle, AlertCircle, RefreshCw,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RiskRing } from '@/components/ui/risk-ring'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { useContract, useUpdateContract } from '@/hooks/useContracts'
import { useToast } from '@/components/ui/toast'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const MOCK_COLLABORATORS = [
  { initials: 'AC', name: 'Alex Chen' },
  { initials: 'MK', name: 'Maya Kim' },
  { initials: 'JL', name: 'James Lee' },
]

const MOCK_ANALYSIS = {
  riskScore: 67,
  summary: 'This contract presents a moderate-to-high risk profile. Primary concerns include unlimited liability exposure in Section 8, a broad IP transfer clause, and an aggressive non-solicitation scope.',
  scores: {
    liability: 78,
    payment: 35,
    ip: 62,
    termination: 45,
  },
  issues: [
    {
      severity: 'high' as const,
      category: 'Liability',
      description: 'Section 8.1 removes consequential damage caps for data breaches, creating unlimited exposure.',
    },
    {
      severity: 'medium' as const,
      category: 'IP Rights',
      description: 'IP assignment clause (Section 4.1) may inadvertently transfer pre-existing tools and frameworks.',
    },
    {
      severity: 'medium' as const,
      category: 'Termination',
      description: 'Client-side termination for convenience has no wind-down fee, unlike the mirrored provision for Service Provider.',
    },
    {
      severity: 'low' as const,
      category: 'Dispute Resolution',
      description: 'Arbitration venue is specified as New York but governing law is California — potential conflict.',
    },
  ],
}

const issueConfig = {
  high: { icon: AlertCircle, color: '#EF4444', label: 'High' },
  medium: { icon: AlertTriangle, color: '#F59E0B', label: 'Medium' },
  low: { icon: AlertTriangle, color: '#2563EB', label: 'Low' },
}

const MOCK_ANSWERS: Record<string, string> = {
  default: 'Based on the contract text, this provision establishes a mutual obligation between both parties. The language is relatively standard for commercial agreements of this type, though I would recommend clarifying the notice requirements and ensuring the time periods are consistent with those referenced in Section 9. Consider consulting with a jurisdiction-specific expert if this contract is governed by non-US law.',
}

export default function Editor() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToast } = useToast()
  const { data: contract, isLoading } = useContract(id ?? '')
  const updateContract = useUpdateContract()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')
  const [savedAt, setSavedAt] = useState(new Date())
  const [rightPanelOpen, setRightPanelOpen] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<typeof MOCK_ANALYSIS | null>(null)
  const [question, setQuestion] = useState('')
  const [asking, setAsking] = useState(false)
  const [answer, setAnswer] = useState('')
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (contract) {
      setTitle(contract.title)
      setContent(contract.content)
    }
  }, [contract])

  const handleContentChange = (val: string) => {
    setContent(val)
    setSaveStatus('unsaved')
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(async () => {
      setSaveStatus('saving')
      await updateContract.mutateAsync({ id: id!, content: val, title })
      setSaveStatus('saved')
      setSavedAt(new Date())
    }, 1500)
  }

  const handleTitleChange = (val: string) => {
    setTitle(val)
    setSaveStatus('unsaved')
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(async () => {
      setSaveStatus('saving')
      await updateContract.mutateAsync({ id: id!, title: val, content })
      setSaveStatus('saved')
      setSavedAt(new Date())
    }, 1500)
  }

  const handleAnalyze = async () => {
    setAnalyzing(true)
    setAnalysis(null)
    await new Promise((r) => setTimeout(r, 2200))
    setAnalysis(MOCK_ANALYSIS)
    setAnalyzing(false)
    addToast('Analysis complete!', 'success')
  }

  const handleAsk = async () => {
    if (!question.trim()) return
    setAsking(true)
    await new Promise((r) => setTimeout(r, 1500))
    setAnswer(MOCK_ANSWERS.default)
    setAsking(false)
  }

  const wordCount = content.split(/\s+/).filter(Boolean).length

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-8 w-96" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!contract && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <p className="text-[#F1F5F9] font-medium">Contract not found</p>
        <Button className="mt-4" onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
      </div>
    )
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Main editor area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Editor toolbar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#1E3A5F] bg-[#162440] flex-shrink-0">
          <div className="flex items-center gap-1">
            {[
              { icon: Bold, title: 'Bold' },
              { icon: Italic, title: 'Italic' },
              { icon: Underline, title: 'Underline' },
            ].map(({ icon: Icon, title }) => (
              <button
                key={title}
                title={title}
                className="h-7 w-7 rounded-[6px] flex items-center justify-center text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9] transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
            <div className="w-px h-5 bg-[#1E3A5F] mx-1" />
            {[
              { icon: Heading1, title: 'Heading 1' },
              { icon: Heading2, title: 'Heading 2' },
              { icon: List, title: 'List' },
            ].map(({ icon: Icon, title }) => (
              <button
                key={title}
                title={title}
                className="h-7 w-7 rounded-[6px] flex items-center justify-center text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9] transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
            <div className="w-px h-5 bg-[#1E3A5F] mx-1" />
            {[
              { icon: Undo, title: 'Undo' },
              { icon: Redo, title: 'Redo' },
            ].map(({ icon: Icon, title }) => (
              <button
                key={title}
                title={title}
                className="h-7 w-7 rounded-[6px] flex items-center justify-center text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9] transition-colors"
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Auto-save indicator */}
            <div className="flex items-center gap-1.5 text-xs">
              {saveStatus === 'saving' && (
                <>
                  <div className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
                  <span className="text-[#94A3B8]">Saving...</span>
                </>
              )}
              {saveStatus === 'saved' && (
                <>
                  <CheckCircle className="h-3.5 w-3.5 text-[#10B981]" />
                  <span className="text-[#94A3B8]">Saved {formatDate(savedAt, 'h:mm a')}</span>
                </>
              )}
              {saveStatus === 'unsaved' && (
                <>
                  <div className="h-1.5 w-1.5 rounded-full bg-[#94A3B8]" />
                  <span className="text-[#94A3B8]">Unsaved changes</span>
                </>
              )}
            </div>
            <Button variant="outline" size="sm">
              <Share2 className="h-3.5 w-3.5" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-3.5 w-3.5" />
              Export
            </Button>
            <button
              onClick={() => setRightPanelOpen((o) => !o)}
              className="h-8 w-8 rounded-[6px] border border-[#1E3A5F] flex items-center justify-center text-[#94A3B8] hover:bg-[#1E3A5F] hover:text-[#F1F5F9] transition-colors"
              title={rightPanelOpen ? 'Close panel' : 'Open panel'}
            >
              {rightPanelOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Contract title */}
        <div className="px-8 py-4 border-b border-[#1E3A5F] bg-[#0D1B2E] flex-shrink-0">
          <input
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="w-full text-xl font-bold text-[#F1F5F9] bg-transparent border-none outline-none placeholder:text-[#94A3B8]"
            placeholder="Contract Title..."
          />
        </div>

        {/* Contract content */}
        <div className="flex-1 overflow-y-auto bg-white">
          <div className="max-w-3xl mx-auto px-8 py-8">
            <textarea
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              className="w-full min-h-full resize-none border-none outline-none"
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: '14px',
                lineHeight: '1.8',
                color: '#1e293b',
                background: 'transparent',
                minHeight: '600px',
              }}
              placeholder="Start typing your contract..."
            />
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between px-4 py-1.5 border-t border-[#1E3A5F] bg-[#162440] text-xs text-[#94A3B8] flex-shrink-0">
          <div className="flex items-center gap-4">
            <span>Type: {contract ? contract.type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : ''}</span>
            <span>Jurisdiction: {contract?.jurisdiction}</span>
          </div>
          <span>{wordCount.toLocaleString()} words</span>
        </div>
      </div>

      {/* RIGHT PANEL */}
      {rightPanelOpen && (
        <div className="w-72 flex-shrink-0 border-l border-[#1E3A5F] bg-[#162440] flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            {/* Analyze */}
            <div className="p-4 border-b border-[#1E3A5F]">
              <Button
                className="w-full"
                size="sm"
                onClick={handleAnalyze}
                loading={analyzing}
                disabled={analyzing}
              >
                {!analyzing && <RefreshCw className="h-3.5 w-3.5" />}
                Analyze Contract
              </Button>

              {analyzing && (
                <div className="flex justify-center py-4">
                  <Spinner label="Analyzing..." />
                </div>
              )}

              {analysis && !analyzing && (
                <div className="mt-4 space-y-4 animate-fade-in">
                  {/* Risk ring */}
                  <div className="flex justify-center">
                    <RiskRing score={analysis.riskScore} size={110} />
                  </div>

                  {/* Category scores */}
                  <div className="space-y-2">
                    {Object.entries(analysis.scores).map(([key, val]) => {
                      const color = val < 35 ? '#10B981' : val < 65 ? '#F59E0B' : '#EF4444'
                      return (
                        <div key={key}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-[#94A3B8] capitalize">{key}</span>
                            <span style={{ color }}>{val}</span>
                          </div>
                          <Progress value={val} color={color} />
                        </div>
                      )
                    })}
                  </div>

                  {/* Issues */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#F1F5F9]">Issues Found</p>
                    {analysis.issues.map((issue, i) => {
                      const config = issueConfig[issue.severity]
                      const Icon = config.icon
                      return (
                        <div key={i} className="rounded-[6px] border border-[#1E3A5F] p-2.5 space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Icon className="h-3.5 w-3.5 flex-shrink-0" style={{ color: config.color }} />
                            <span className="text-xs font-medium text-[#F1F5F9]">{issue.category}</span>
                            <Badge
                              className="ml-auto text-[10px] px-1.5 py-0"
                              style={{
                                backgroundColor: `${config.color}20`,
                                color: config.color,
                                border: `1px solid ${config.color}30`,
                              }}
                            >
                              {config.label}
                            </Badge>
                          </div>
                          <p className="text-xs text-[#94A3B8]">{issue.description}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Ask AI */}
            <div className="p-4 border-b border-[#1E3A5F]">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-6 w-6 rounded-[6px] bg-[#2563EB]/20 flex items-center justify-center">
                  <MessageSquare className="h-3.5 w-3.5 text-[#2563EB]" />
                </div>
                <span className="text-sm font-semibold text-[#F1F5F9]">Ask AI</span>
              </div>

              <div className="space-y-2">
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask a question about this contract..."
                  rows={3}
                  className="w-full rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] px-3 py-2 text-xs text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none"
                />
                <Button
                  size="sm"
                  className="w-full"
                  onClick={handleAsk}
                  loading={asking}
                  disabled={asking || !question.trim()}
                >
                  {!asking && <Wand2 className="h-3.5 w-3.5" />}
                  Ask
                </Button>

                {answer && !asking && (
                  <div className="rounded-[8px] border border-[#2563EB]/20 bg-[#2563EB]/5 p-3 animate-fade-in">
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{answer}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Collaborators */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-6 w-6 rounded-[6px] bg-[#10B981]/20 flex items-center justify-center">
                  <Users className="h-3.5 w-3.5 text-[#10B981]" />
                </div>
                <span className="text-sm font-semibold text-[#F1F5F9]">Collaborators</span>
              </div>

              <div className="space-y-2">
                {MOCK_COLLABORATORS.map((c) => (
                  <div key={c.initials} className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-[10px]">{c.initials}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-[#94A3B8]">{c.name}</span>
                    <div className="ml-auto h-1.5 w-1.5 rounded-full bg-[#10B981]" title="Online" />
                  </div>
                ))}
              </div>

              <Button variant="outline" size="sm" className="w-full mt-3 text-xs">
                Invite collaborators
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
