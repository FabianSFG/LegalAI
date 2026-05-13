import * as React from 'react'
import { cn } from '@/lib/utils'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-[#F1F5F9]">{label}</label>
        )}
        <textarea
          className={cn(
            'flex min-h-[80px] w-full rounded-[8px] border border-[#1E3A5F] bg-[#0D1B2E] px-3 py-2 text-sm text-[#F1F5F9] placeholder:text-[#94A3B8] transition-all duration-200 resize-none',
            'focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-[#EF4444] focus:ring-[#EF4444]',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="text-xs text-[#EF4444]">{error}</p>}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea }
