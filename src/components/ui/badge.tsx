import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-[999px] px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[#1E3A5F] text-[#F1F5F9]',
        primary: 'bg-[#2563EB]/20 text-[#2563EB] border border-[#2563EB]/30',
        success: 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30',
        warning: 'bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30',
        danger: 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30',
        gray: 'bg-[#94A3B8]/20 text-[#94A3B8] border border-[#94A3B8]/30',
        outline: 'border border-[#1E3A5F] text-[#94A3B8]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
