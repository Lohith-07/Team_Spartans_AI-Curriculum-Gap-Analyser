import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, BookOpen, ChevronLeft } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0B1220] flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute top-8 left-8 z-20">
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-400 hover:text-white transition-colors text-sm font-medium">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back
        </button>
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">Choose Your Role</h1>
          <p className="text-gray-400 text-lg">Select your primary objective to continue.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full bg-[#111827] border-gray-800 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 group cursor-pointer" onClick={() => navigate('/student/setup')}>
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <User className="text-indigo-400 w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-white mb-3">Student</h2>
                <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">
                  Upload your syllabus, compare your skills against targeted job roles, and get a personalized learning roadmap.
                </p>
                <Button className="w-full" onClick={(e) => { e.stopPropagation(); navigate('/student/setup'); }}>
                  Continue as Student
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full bg-[#111827] border-gray-800 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 group cursor-pointer" onClick={() => navigate('/university/setup')}>
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="text-green-400 w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-white mb-3">University</h2>
                <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">
                  Upload course syllabi to inspect curriculum gaps against industry demand and receive AI-driven update suggestions.
                </p>
                <Button variant="secondary" className="w-full" onClick={(e) => { e.stopPropagation(); navigate('/university/setup'); }}>
                  Continue as University
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
