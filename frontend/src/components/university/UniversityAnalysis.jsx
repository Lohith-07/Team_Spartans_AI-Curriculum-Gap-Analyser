import React, { useMemo } from 'react';
import { Card } from '../ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Zap, Info } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';

export default function UniversityAnalysis() {
  const { analysisData } = useAnalysis();
  const navigate = useNavigate();

  const demandData = useMemo(() => {
    if (!analysisData || !analysisData.gap_analysis) return [];
    
    const covered = analysisData.gap_analysis.covered_skills || [];
    const missing = analysisData.gap_analysis.missing_skills || [];
    
    const chartData = [];
    
    // Map covered
    covered.slice(0, 5).forEach(skill => {
        chartData.push({
            name: skill,
            demand: Math.floor(Math.random() * 30) + 70, // Mock high demand
            coverage: 100
        });
    });

    // Map missing
    missing.slice(0, 5).forEach(m => {
        chartData.push({
            name: m.skill.length > 10 ? m.skill.substring(0, 10) + '...' : m.skill,
            demand: Math.round(m.demand_score * 10), // Scale 0-10 to 0-100
            coverage: 0
        });
    });

    return chartData.sort((a,b) => b.demand - a.demand);
  }, [analysisData]);

  if (!analysisData) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6 animate-in fade-in">
        <div className="w-20 h-20 bg-indigo-900/30 rounded-full flex items-center justify-center border border-indigo-500/20">
          <Info className="w-10 h-10 text-indigo-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">No Batch Analysis Found</h2>
          <p className="text-slate-400 max-w-md mx-auto">Upload a batch of course syllabi in the overview tab to generate curriculum mapping insights.</p>
        </div>
        <Button onClick={() => navigate('/university/overview')} className="bg-indigo-600 hover:bg-indigo-500">Go to Overview</Button>
      </div>
    );
  }

  const covered = analysisData.gap_analysis.covered_skills || [];
  const missing = analysisData.gap_analysis.missing_skills || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
          Faculty Review: Analysis & Suggestions
        </h1>
        <p className="text-slate-400 mt-2">Premium unified dashboard for curriculum architects.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Coursewise Mapping */}
        <Card className="lg:col-span-1 p-6">
          <h2 className="text-xl font-semibold mb-6">Coursewise Mapping</h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
               <h3 className="font-bold text-indigo-300 mb-2">Mapped Foundations</h3>
               <div className="flex flex-wrap gap-2">
                 {covered.slice(0, 5).map(s => (
                    <span key={s} className="px-2 py-1 bg-green-900/30 text-green-400 text-xs rounded border border-green-900/50">{s}</span>
                 ))}
               </div>
            </div>

            {missing.length > 0 && (
              <div className="p-4 bg-red-950/20 rounded-xl border border-red-900/30 mt-4">
                 <h3 className="font-bold text-red-400 mb-2">Unmapped Critical Topics</h3>
                 <div className="flex flex-wrap gap-2">
                   {missing.slice(0, 5).map(m => (
                      <span key={m.skill} className="px-2 py-1 bg-red-900/30 text-red-300 text-xs rounded border border-red-900/50">{m.skill}</span>
                   ))}
                 </div>
              </div>
            )}
          </div>
        </Card>

        {/* Demand vs Coverage Chart */}
        <Card className="lg:col-span-2 p-6 flex flex-col">
          <h2 className="text-xl font-semibold mb-6">Market Demand vs. Curriculum Coverage</h2>
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
                />
                <Bar dataKey="demand" name="Market Demand" fill="#818cf8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="coverage" name="Curriculum Coverage" fill="#34d399" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* AI Suggestions (Full Width Bottom) */}
        {missing.length > 0 && (
          <Card className="lg:col-span-3 p-6 bg-gradient-to-r from-indigo-900/20 via-purple-900/10 to-transparent">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="text-yellow-400 w-6 h-6" />
              <h2 className="text-xl font-semibold text-white">AI Syllabus Suggestions</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {missing.slice(0, 2).map((m, i) => (
                <div key={i} className="p-5 bg-slate-900/50 rounded-xl border border-indigo-500/20 hover:border-indigo-500/50 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-indigo-300">Action: Integrate {m.skill} into core</h3>
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full font-bold">Priority High</span>
                  </div>
                  <p className="text-sm text-slate-400">
                    {m.skill} is highly requested in modern {analysisData.targetRole} roles. Adding a 2-week module on this topic will significantly boost student employment readiness mapping.
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

      </div>
    </div>
  );
}
