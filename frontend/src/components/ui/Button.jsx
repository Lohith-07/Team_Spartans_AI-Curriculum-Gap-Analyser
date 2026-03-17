import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './Card';

export function Button({ className, variant = 'primary', children, ...props }) {
  const baseStyles = "inline-flex items-center justify-center rounded-xl font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/30 focus:ring-blue-500 px-6 py-3",
    secondary: "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 focus:ring-slate-500 px-6 py-3",
    outline: "border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 focus:ring-blue-500 px-6 py-3"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
