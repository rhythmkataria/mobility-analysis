import * as React from "react"

const Alert = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const variantClasses = {
    default: "bg-slate-50 text-slate-900 border-slate-200",
    success: "bg-emerald-50/70 text-emerald-900 border-emerald-200 glow-success",
    warning: "bg-amber-50/70 text-amber-900 border-amber-200 glow-amber",
    danger: "bg-rose-50/70 text-rose-900 border-rose-200 glow-danger",
  }

  return (
    <div
      ref={ref}
      role="alert"
      className={`relative w-full rounded-lg border p-4 transition-all duration-300 ${variantClasses[variant]} ${className}`}
      {...props}
    />
  )
})
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={`font-heading mb-1 text-xs font-bold leading-none tracking-wider text-slate-800 ${className}`}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`text-[11px] text-slate-600 leading-relaxed ${className}`}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }
