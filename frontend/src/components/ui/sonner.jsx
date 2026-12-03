import { Toaster as Sonner, toast } from "sonner"

// No next-themes here: this is a CRA app without ThemeProvider. Pulling
 // useTheme() without a provider is fine, but Sonner's portal toasts plus
 // theme churn were contributing to removeChild/insertBefore crashes in
 // React 18's commit phase. Keep the toaster plain and stable.
const Toaster = (props) => (
  <Sonner
    theme="light"
    className="toaster group"
    toastOptions={{
      classNames: {
        toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    }}
    {...props}
  />
)

export { Toaster, toast }
