import React from 'react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';

export default function StudentAnalysis() {
  const { analysisData } = useAnalysis();
  const navigate = useNavigate();

  if (!analysisData) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6 animate-in fade-in">
        <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center">
          <Info className="w-10 h-10 text-slate-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">No Analysis Data Available</h2>
          <p className="text-slate-400 max-w-md mx-auto">Please upload your syllabus and run an analysis to view detailed comparisons.</p>
        </div>
        <Button onClick={() => navigate('/student/setup')}>Go to Setup</Button>
      </div>
    );
  }

  const { gap_analysis, targetRole } = analysisData;
  const readiness = Math.round(gap_analysis.readiness_score || 0);
  const coveredSkills = gap_analysis.covered_skills || [];
  const missingSkills = gap_analysis.missing_skills || [];
  
  // Format data for Recharts (Demand Chart)
  // We'll map the top skills and their demand vs coverage
  const allTrendingKeys = Object.keys(gap_analysis.skill_demand || {}).sort((a,b) => gap_analysis.skill_demand[b].demand_score - gap_analysis.skill_demand[a].demand_score).slice(0, 7);
  
  const chartData = allTrendingKeys.map(skill => {
    const isCovered = coveredSkills.some(s => s === skill);
    const demand = Math.round(gap_analysis.skill_demand[skill].demand_score * 10); // scale 0-100 implicitly
    return {
      name: skill.length > 10 ? skill.substring(0, 10) + '...' : skill,
      fullName: skill,
      demand: demand,
      coverage: isCovered ? demand : 0 // If covered, show filled bar bridging the gap
    };
  });
  
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          Detailed Comparison
        </h1>
        <p className="text-slate-400 mt-2">Syllabus vs live {targetRole} job market demands.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Skill Comparison Matrix */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center justify-between">
            Skill Comparison Matrix
            <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full font-mono">{coveredSkills.length} Covered</span>
          </h2>
          <div className="space-y-6">
            
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="text-green-400 w-5 h-5" />
                <h3 className="text-sm font-medium text-slate-300">Covered in Syllabus</h3>
              </div>
              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                {coveredSkills.length > 0 ? coveredSkills.map(s => (
                  <span key={s} className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 rounded-md text-sm">
                    {s}
                  </span>
                )) : <p className="text-sm text-slate-500 italic">No semantic matches found.</p>}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="text-red-400 w-5 h-5" />
                <h3 className="text-sm font-medium text-slate-300">Missing (Targeted Gaps)</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {missingSkills.length > 0 ? missingSkills.map(s => (
                  <span key={s.skill} className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-md text-sm shadow-[0_0_10px_rgba(239,68,68,0.05)]">
                    {s.skill}
                  </span>
                )) : <p className="text-sm text-slate-500 italic">Great job! No major gaps detected.</p>}
              </div>
            </div>

          </div>
        </Card>

        <div className="space-y-6">
          {/* Industry Readiness Progress */}
          <Card className="p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full" />
            <h2 className="text-xl font-semibold mb-4">Industry Readiness Match</h2>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-400">{readiness}%</span>
            </div>
            <div className="w-full h-4 bg-slate-800/80 rounded-full overflow-hidden mt-6 border border-slate-700">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${readiness}%` }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full relative"
              >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[shimmer_1s_linear_infinite]" />
              </motion.div>
            </div>
            {missingSkills.length > 0 && (
              <p className="text-sm text-slate-400 mt-6 bg-slate-900/50 p-3 flex rounded-lg border border-slate-800">
                 <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2 shrink-0 mt-0.5" />
                 <span>
                  "<span className="text-white font-medium">{missingSkills[0].skill}</span>" is highly demanded ({missingSkills[0].demand_score.toFixed(1)}/10 severity) but missing from your syllabus.
                 </span>
              </p>
            )}
          </Card>

          {/* Demand vs Coverage Chart */}
          <Card className="p-6 h-[320px] flex flex-col">
            <h2 className="text-lg font-semibold mb-4">Top Skills: Demand vs Syllabus Coverage</h2>
            <div className="flex-1 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 12}} />
                  <YAxis stroke="#64748b" tick={{fontSize: 12}} />
                  <Tooltip 
                    cursor={{ fill: '#0f172a', opacity: 0.5 }}
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    labelStyle={{ color: '#f8fafc', fontWeight: 'bold', marginBottom: '4px' }}
                    formatter={(value, name) => [value, name === 'demand' ? 'Market Demand' : 'Your Coverage']}
                  />
                  <Bar dataKey="demand" fill="#334155" radius={[4, 4, 0, 0]} barSize={24} />
                  <Bar dataKey="coverage" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={24} style={{ transform: 'translateX(-24px)' }} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
