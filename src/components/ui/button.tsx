import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1B2E] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#2563EB] text-white hover:bg-[#1d4ed8] active:bg-[#1e40af] shadow-sm',
        destructive:
          'bg-[#EF4444] text-white hover:bg-[#dc2626] active:bg-[#b91c1c]',
        outline:
          'border border-[#1E3A5F] bg-transparent text-[#F1F5F9] hover:bg-[#162440] hover:border-[#2563EB]',
        ghost:
          'bg-transparent text-[#94A3B8] hover:bg-[#162440] hover:text-[#F1F5F9]',
        link:
          'bg-transparent text-[#2563EB] underline-offset-4 hover:underline p-0 h-auto',
        success:
          'bg-[#10B981] text-white hover:bg-[#059669]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-6 text-base',
        xl: 'h-14 px-8 text-lg',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="dot-pulse flex items-center gap-1">
            <span />
            <span />
            <span />
          </span>
        ) : (
          children
        )}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
