import * as React from "react"

const Slider = React.forwardRef(({ className, min = 0, max = 100, step = 1, value = [0], onValueChange, ...props }, ref) => {
  const handleChange = (e) => {
    if (onValueChange) {
      onValueChange([parseFloat(e.target.value)]);
    }
  }

  return (
    <div className="relative flex w-full touch-none select-none items-center">
      <input
        type="range"
        ref={ref}
        min={min}
        max={max}
        step={step}
        value={value[0]}
        onChange={handleChange}
        className={`w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600 transition-all focus:outline-none ${className}`}
        {...props}
      />
    </div>
  )
})
Slider.displayName = "Slider"

export { Slider }
