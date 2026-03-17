import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, BookOpen, ChevronLeft } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-8 left-8 z-20">
        <button onClick={() => navigate(-1)} className="flex items-center text-slate-400 hover:text-white transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" /> Back
        </button>
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Choose Your Role</h1>
          <p className="text-slate-400 text-lg">Select your primary objective to continue the analysis.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-8 h-full flex flex-col items-center text-center group hover:border-blue-500/50 transition-colors">
              <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="text-blue-400 w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Student</h2>
              <p className="text-slate-400 mb-8 flex-grow">
                Upload your syllabus, compare your skills against targeted job roles, and get a personalized learning roadmap.
              </p>
              <Button onClick={() => navigate('/student/setup')} className="w-full">
                Continue as Student
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-8 h-full flex flex-col items-center text-center group hover:border-indigo-500/50 transition-colors">
              <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BookOpen className="text-indigo-400 w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">University</h2>
              <p className="text-slate-400 mb-8 flex-grow">
                Upload course syllabi to inspect curriculum gaps against industry demand and receive AI-driven update suggestions.
              </p>
              <Button onClick={() => navigate('/university/setup')} variant="secondary" className="w-full border-indigo-500/30 hover:bg-slate-800">
                Continue as University
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
