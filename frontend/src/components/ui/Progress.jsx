import React from "react"
import { cn } from "./Card"

const Progress = React.forwardRef(({ className, value, indicatorColor = "bg-indigo-500", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative h-4 w-full overflow-hidden rounded-full bg-gray-800",
      className
    )}
    {...props}
  >
    <div
      className={cn("h-full w-full flex-1 transition-all", indicatorColor)}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </div>
))
Progress.displayName = "Progress"

export { Progress }
