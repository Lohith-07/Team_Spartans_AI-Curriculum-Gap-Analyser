import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity, Play, Cpu, Briefcase, FileCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-[40%] -left-[10%] w-[70%] h-[70%] rounded-full bg-blue-900/20 blur-[120px] mix-blend-screen" />
        <div className="absolute -bottom-[40%] -right-[10%] w-[70%] h-[70%] rounded-full bg-indigo-900/20 blur-[120px] mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8"
        >
          <Activity className="text-blue-400 w-5 h-5" />
          <span className="text-sm font-medium text-slate-300">Intelligent Curriculum Analysis</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6"
        >
          Bridge the Gap Between <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            Education & Industry
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto mb-10"
        >
          Upload syllabi, compare with real-time job trends, and get personalized insights for students or university curriculum teams.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center flex-col sm:flex-row gap-4"
        >
          <Button onClick={() => navigate('/role-selection')} className="text-lg">
            Get Started
          </Button>
          <Button variant="secondary" className="text-lg gap-2">
            <Play size={20} /> Watch Demo
          </Button>
        </motion.div>

        {/* Feature Highlights bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          <Card className="p-6 text-left border-transparent bg-white/[0.02]">
            <Cpu className="text-blue-400 w-10 h-10 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Skill Gap Detection</h3>
            <p className="text-slate-400 text-sm">Semantic AI matching of coursework against industry skill demands.</p>
          </Card>
          <Card className="p-6 text-left border-transparent bg-white/[0.02]">
            <Briefcase className="text-indigo-400 w-10 h-10 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Real-Time Job Analysis</h3>
            <p className="text-slate-400 text-sm">Time-weighted scoring favoring the most recently posted roles.</p>
          </Card>
          <Card className="p-6 text-left border-transparent bg-white/[0.02]">
            <FileCheck className="text-purple-400 w-10 h-10 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Personalized Reports</h3>
            <p className="text-slate-400 text-sm">Actionable roadmaps for students and curriculum suggestions for faculty.</p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
