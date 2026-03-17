import React from 'react';
import { cn } from './Card';

const Badge = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "border-transparent bg-indigo-500 text-white hover:bg-indigo-500/80",
    secondary: "border-transparent bg-gray-800 text-gray-100 hover:bg-gray-800/80",
    destructive: "border-transparent bg-red-500 text-white hover:bg-red-500/80",
    outline: "border border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800/50 hover:text-white",
    success: "border-transparent bg-green-500/10 text-green-500 hover:bg-green-500/20",
    error: "border-transparent bg-red-500/10 text-red-500 hover:bg-red-500/20",
  };

  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  );
});

Badge.displayName = "Badge";

export { Badge };
