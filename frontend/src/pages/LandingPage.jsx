import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity, Play, Cpu, Briefcase, FileCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#0B1220] flex flex-col items-center justify-center overflow-hidden font-sans">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-900/10 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-900/10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16 w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 bg-gray-900/50 border border-gray-800 rounded-full px-4 py-1.5 mb-8"
        >
          <Activity className="text-indigo-400 w-4 h-4" />
          <span className="text-xs font-medium text-gray-300 uppercase tracking-widest">Intelligent Curriculum Analysis</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight"
        >
          Bridge the Gap Between <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
            Education & Industry
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 max-w-2xl text-lg text-gray-400 mx-auto mb-10"
        >
          Analyze curricula against real-time job trends and get AI-powered insights.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center flex-col sm:flex-row gap-4"
        >
          <Button size="lg" onClick={() => navigate('/role-selection')} className="text-md px-8 h-12">
            Get Started
          </Button>
          <Button size="lg" variant="secondary" className="text-md px-8 h-12 gap-2">
            <Play size={18} /> View Demo
          </Button>
        </motion.div>

        {/* Feature Highlights bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left"
        >
          <Card className="bg-[#111827] border-gray-800">
            <CardHeader>
              <Cpu className="text-indigo-400 w-8 h-8 mb-2" />
              <CardTitle className="text-lg">Skill Gap Detection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400">Semantic AI matching of coursework against industry skill demands.</p>
            </CardContent>
          </Card>

          <Card className="bg-[#111827] border-gray-800">
            <CardHeader>
              <Briefcase className="text-blue-400 w-8 h-8 mb-2" />
              <CardTitle className="text-lg">Real-Time Job Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400">Time-weighted scoring favoring the most recently posted roles.</p>
            </CardContent>
          </Card>

          <Card className="bg-[#111827] border-gray-800">
            <CardHeader>
              <FileCheck className="text-green-400 w-8 h-8 mb-2" />
              <CardTitle className="text-lg">Personalized Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400">Actionable roadmaps for students and curriculum suggestions for faculty.</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
