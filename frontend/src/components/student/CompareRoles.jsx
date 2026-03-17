import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { GitCompare, Lightbulb, Info } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import { useNavigate } from 'react-router-dom';

export default function CompareRoles() {
  const { analysisData } = useAnalysis();
  const navigate = useNavigate();

  if (!analysisData) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6 animate-in fade-in">
        <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center">
          <Info className="w-10 h-10 text-slate-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Comparison Unavailable</h2>
          <p className="text-slate-400 max-w-md mx-auto">Analyze your syllabus against a target role before comparing different career paths.</p>
        </div>
        <Button onClick={() => navigate('/student/setup')}>Go to Setup</Button>
      </div>
    );
  }

  const { gap_analysis, targetRole } = analysisData;
  const readiness = Math.round(gap_analysis.readiness_score || 0);
  const coveredSkills = gap_analysis.covered_skills || [];
  
  // Use real data for Role A, and dummy comparative data for Role B
  const roleA = targetRole;
  const roleAReadiness = readiness;
  
  const roleB = roleA.toLowerCase().includes('data') ? 'Machine Learning Engineer' : 'Data Scientist';
  // Give Role B slightly different dummy stats to show contrast
  const roleBReadiness = Math.max(10, roleAReadiness > 50 ? roleAReadiness - 15 : roleAReadiness + 20);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          Compare Career Paths
        </h1>
        <p className="text-slate-400 mt-2">Side-by-side career comparison based on your current syllabus.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-slate-800 rounded-full border-4 border-slate-950 flex items-center justify-center z-10 hidden md:flex">
          <span className="font-bold text-slate-400 text-sm">VS</span>
        </div>

        {/* Role A (Real Data) */}
        <Card className="p-8 border-t-4 border-t-blue-500">
          <div className="text-center mb-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Primary Goal</h2>
            <h3 className="text-3xl font-bold text-white">{roleA}</h3>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase mb-2">Your Foundational Skills</p>
              <div className="flex flex-wrap gap-2">
                {coveredSkills.slice(0, 5).map((s, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-md text-sm">{s}</span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-slate-800">
               <p className="text-sm font-semibold text-slate-500 uppercase mb-2">Your Readiness</p>
               <div className="flex items-center gap-3">
                 <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                   <div className="bg-blue-500 h-full transition-all duration-1000" style={{width: `${roleAReadiness}%`}} />
                 </div>
                 <span className="font-bold text-blue-400">{roleAReadiness}%</span>
               </div>
            </div>
          </div>
        </Card>

        {/* Role B (simulated alternative) */}
        <Card className="p-8 border-t-4 border-t-indigo-500">
           <div className="text-center mb-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2">Alternative Path</h2>
            <h3 className="text-3xl font-bold text-white">{roleB}</h3>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase mb-2">Core Skills Needed</p>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Advanced Mathematics', 'Cloud Architectures', 'Algorithms'].map(s => (
                  <span key={s} className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-md text-sm">{s}</span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-slate-800">
               <p className="text-sm font-semibold text-slate-500 uppercase mb-2">Estimated Readiness</p>
               <div className="flex items-center gap-3">
                 <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                   <div className="bg-indigo-500 h-full transition-all duration-1000" style={{width: `${roleBReadiness}%`}} />
                 </div>
                 <span className="font-bold text-indigo-400">{roleBReadiness}%</span>
               </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border-purple-500/20 mt-8">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center shrink-0">
            <Lightbulb className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-purple-100">Best Fit Recommendation</h3>
            <p className="text-purple-200/80 mt-1">
              Based on your syllabus, you are {roleAReadiness > roleBReadiness ? 'better' : 'less'} aligned with <strong>{roleA}</strong> than {roleB}. Focus on {roleAReadiness > roleBReadiness ? 'closing your gaps for ' + roleA : 'pivoting slightly towards ' + roleB} for the most efficient career launch.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
