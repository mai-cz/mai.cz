
import { useTheme } from "next-themes"
import { Toaster as Sonner, toast as sonnerToast } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          success:
            "group-[.toaster]:bg-[#F2FCE2] group-[.toaster]:text-green-800 group-[.toaster]:border-green-200",
          error:
            "group-[.toaster]:bg-red-50 group-[.toaster]:text-red-800 group-[.toaster]:border-red-200",
          warning:
            "group-[.toaster]:bg-[#FEF7CD] group-[.toaster]:text-yellow-800 group-[.toaster]:border-yellow-200",
        },
      }}
      {...props}
    />
  )
}

// Helper functions for colored toasts
const toast = {
  ...sonnerToast,
  success: (message: string, options = {}) => {
    return sonnerToast(message, { ...options, className: "success" })
  },
  error: (message: string, options = {}) => {
    return sonnerToast(message, { ...options, className: "error" })
  },
  warning: (message: string, options = {}) => {
    return sonnerToast(message, { ...options, className: "warning" })
  }
}

export { Toaster, toast }
