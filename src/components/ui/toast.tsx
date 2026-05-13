import * as React from 'react'
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastContextType {
  toasts: Toast[]
  addToast: (message: string, type?: ToastType, duration?: number) => void
  removeToast: (id: string) => void
}

export const ToastContext = React.createContext<ToastContextType>({
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
})

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([])

  const addToast = React.useCallback(
    (message: string, type: ToastType = 'success', duration = 3000) => {
      const id = String(Date.now())
      setToasts((prev) => [...prev, { id, message, type, duration }])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, duration)
    },
    []
  )

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  return React.useContext(ToastContext)
}

const toastIcons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="h-5 w-5 text-[#10B981]" />,
  error: <AlertCircle className="h-5 w-5 text-[#EF4444]" />,
  warning: <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />,
  info: <Info className="h-5 w-5 text-[#2563EB]" />,
}

const toastStyles: Record<ToastType, string> = {
  success: 'border-l-4 border-l-[#10B981]',
  error: 'border-l-4 border-l-[#EF4444]',
  warning: 'border-l-4 border-l-[#F59E0B]',
  info: 'border-l-4 border-l-[#2563EB]',
}

export function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: () => void }) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-[8px] border border-[#1E3A5F] bg-[#162440] p-4 shadow-xl animate-fade-in',
        toastStyles[toast.type]
      )}
    >
      {toastIcons[toast.type]}
      <p className="flex-1 text-sm text-[#F1F5F9]">{toast.message}</p>
      <button
        onClick={onRemove}
        className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
