
import * as React from "react"

import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"
import { useToast as useToastOriginal } from "@/components/ui/use-toast"

export const ToastAction = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className="bg-white rounded-md border border-slate-200 px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-50"
    {...props}
  />
))
ToastAction.displayName = "ToastAction"

export function Toaster() {
  const { toasts } = useToastOriginal()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}

// Re-export useToast to maintain API compatibility
export { useToastOriginal as useToast }

// Export a simpler toast function for direct usage
export const toast = {
  success: (message: string) => {
    useToastOriginal().toast({
      title: "Úspěch",
      description: message,
      variant: "success",
    })
  },
  error: (message: string) => {
    useToastOriginal().toast({
      title: "Chyba",
      description: message,
      variant: "error",
    })
  },
  info: (message: string) => {
    useToastOriginal().toast({
      title: "Informace",
      description: message,
      variant: "default",
    })
  },
  warning: (message: string) => {
    useToastOriginal().toast({
      title: "Upozornění",
      description: message,
      variant: "warning",
    })
  },
}
