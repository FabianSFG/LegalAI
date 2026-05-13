import { cn } from '@/lib/utils'

interface SpinnerProps {
  className?: string
  label?: string
}

export function Spinner({ className, label }: SpinnerProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <div className="dot-pulse flex items-center gap-2">
        <span />
        <span />
        <span />
      </div>
      {label && <p className="text-sm text-[#94A3B8] animate-pulse">{label}</p>}
    </div>
  )
}
