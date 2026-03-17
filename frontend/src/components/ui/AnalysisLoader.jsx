import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Search, LayoutDashboard } from 'lucide-react';

export default function AnalysisLoader({ message = "Analyzing curriculum vs industry trends..." }) {
  return (
    <div className="w-full h-64 flex flex-col items-center justify-center space-y-6">
      <div className="relative">
        {/* Outer rotating ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 rounded-full border-t-2 border-r-2 border-blue-500 border-opacity-50"
        />
        {/* Inner rotating ring (opposite direction) */}
         <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 m-2 rounded-full border-b-2 border-l-2 border-indigo-400 border-opacity-50"
        />
        
        {/* Center pulsing icon */}
        <motion.div 
          animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Cpu className="text-blue-400 w-8 h-8" />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h3 className="text-xl font-bold text-white mb-2 tracking-wide">AI Engine Processing</h3>
        <p className="text-slate-400 max-w-sm mx-auto animate-pulse">{message}</p>
      </motion.div>
    </div>
  );
}
