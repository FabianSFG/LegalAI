import { cn } from '@/lib/utils'
import type { RiskLevel } from '@/types'

interface RiskBadgeProps {
  level: RiskLevel
  className?: string
}

const riskConfig: Record<RiskLevel, { label: string; className: string }> = {
  low: {
    label: 'Low Risk',
    className: 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30',
  },
  medium: {
    label: 'Medium Risk',
    className: 'bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30',
  },
  high: {
    label: 'High Risk',
    className: 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30',
  },
}

export function RiskBadge({ level, className }: RiskBadgeProps) {
  const config = riskConfig[level]
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[999px] px-2.5 py-0.5 text-xs font-medium',
        config.className,
        className
      )}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  )
}
