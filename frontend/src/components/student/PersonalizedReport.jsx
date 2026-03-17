import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { BookOpen, ExternalLink, Trophy, Star, Info, Download, UserCircle, Map, ListChecks, Link2 } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import { useNavigate } from 'react-router-dom';

export default function PersonalizedReport() {
  const { analysisData } = useAnalysis();
  const navigate = useNavigate();

  if (!analysisData) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6 animate-in fade-in">
        <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center">
          <Info className="w-10 h-10 text-slate-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">No Report Available</h2>
          <p className="text-slate-400 max-w-md mx-auto">Upload your syllabus and run the analysis first to generate your personalized learning roadmap.</p>
        </div>
        <Button onClick={() => navigate('/student/setup')}>Go to Setup</Button>
      </div>
    );
  }

  const { gap_analysis, targetRole } = analysisData;
  const missingSkills = gap_analysis.missing_skills || [];
  const coveredSkills = gap_analysis.covered_skills || [];
  const prioritySkills = [...missingSkills].sort((a,b) => b.demand_score - a.demand_score);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Your Action Plan
          </h1>
          <p className="text-slate-400 mt-2">Personalized learning recommendations to reach {targetRole} readiness.</p>
        </div>
        <Button variant="secondary" className="flex items-center gap-2 border-slate-700 bg-slate-800 hover:bg-slate-700">
          <Download className="w-4 h-4" /> Export PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          {/* Profile Card */}
          <Card className="p-6 border-indigo-500/10">
            <div className="flex items-center gap-3 mb-6">
              <UserCircle className="text-indigo-400 w-8 h-8" />
              <h2 className="text-xl font-semibold">Profile Overview</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Target Role</p>
                <p className="font-medium text-white text-lg bg-indigo-500/10 px-3 py-2 rounded-lg inline-block border border-indigo-500/20">{targetRole}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Primary Strengths</p>
                <div className="flex flex-wrap gap-2">
                  {coveredSkills.slice(0, 3).map(s => (
                    <span key={s} className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-sm">{s}</span>
                  ))}
                  {coveredSkills.length === 0 && <span className="text-sm text-slate-500">Awaiting analysis</span>}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-blue-500/10">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Trophy className="text-blue-400" /> High Priority Learning Paths
            </h2>
            
            <div className="space-y-4">
              {prioritySkills.length > 0 ? prioritySkills.slice(0, 4).map((skill, index) => (
                <div key={index} className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-4 relative overflow-hidden group">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="flex flex-col justify-center items-center w-12 h-12 bg-blue-500/10 rounded-full text-blue-400 font-bold shrink-0">
                    {index + 1}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-white mb-1">{skill.skill}</h3>
                    <p className="text-sm text-slate-400 mb-3">Crucial for {targetRole} roles. Demand Score: <span className="text-red-400 font-mono">{skill.demand_score.toFixed(1)}/10</span></p>
                    
                    <div className="flex flex-wrap gap-2">
                      <a href={`https://www.coursera.org/search?query=${encodeURIComponent(skill.skill)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs px-3 py-1.5 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-md transition-colors">
                        <BookOpen className="w-3 h-3" /> Coursera
                      </a>
                      <a href={`https://www.udemy.com/courses/search/?q=${encodeURIComponent(skill.skill)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs px-3 py-1.5 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 rounded-md transition-colors">
                        <BookOpen className="w-3 h-3" /> Udemy
                      </a>
                    </div>
                  </div>
                </div>
              )) : (
                 <div className="text-center py-8">
                    <Star className="w-12 h-12 text-yellow-500 mx-auto mb-3 opacity-50" />
                    <p className="text-slate-400">You have no major missing skills! You are highly aligned with the market.</p>
                 </div>
              )}
            </div>
          </Card>
          
          {/* Roadmap */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Map className="text-indigo-400 w-8 h-8" />
              <h2 className="text-xl font-semibold">Learning Roadmap</h2>
            </div>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
              
              {prioritySkills.slice(0, 3).map((step, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-indigo-500/30 bg-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                     <span className="text-indigo-400 font-bold">{idx + 1}</span>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-800/50 p-4 rounded-xl border border-slate-700 shadow flex flex-col hover:border-indigo-500/50 transition-colors">
                    <span className="font-semibold text-white">Master {step.skill}</span>
                  </div>
                </div>
              ))}

              {prioritySkills.length === 0 && (
                <p className="text-slate-500 w-full text-center">Your roadmap is complete!</p>
              )}
            </div>
          </Card>

        </div>

        <div className="space-y-6">
          <Card className="p-6 bg-gradient-to-br from-indigo-900/40 to-slate-900 border-indigo-500/20">
            <h2 className="text-lg font-semibold mb-4 text-white">AI Career Coach</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <p>
                Based on your syllabus, you have a solid theoretical foundation. However, the {targetRole} market currently prioritizes <strong className="text-indigo-400">applied frameworks</strong>.
              </p>
              {prioritySkills.length > 0 && (
                <p>
                  Focusing on <strong>{prioritySkills[0].skill}</strong> could boost your resume match rate significantly for entry-level positions.
                </p>
              )}
              <div className="pt-4 border-t border-indigo-500/20">
                 <button className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 text-sm font-medium">
                   View full AI analysis <ExternalLink className="w-3 h-3" />
                 </button>
              </div>
            </div>
          </Card>

          {/* Resources */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <ListChecks className="text-purple-400 w-6 h-6" />
              <h2 className="text-lg font-semibold">Quick Resources</h2>
            </div>
            <ul className="space-y-4">
              {[
                { title: `Top 50 ${targetRole} Interview Qs`, src: 'LeetCode / Glassdoor' },
                { title: 'Resume Boilerplate Templates', src: 'Overleaf' },
                { title: 'Industry Portfolio Projects', src: 'GitHub Explorer' }
              ].map((res, i) => (
                <li key={i} className="group flex items-start gap-4 p-3 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-700">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Link2 className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white group-hover:text-purple-300 transition-colors">{res.title}</p>
                    <p className="text-sm text-slate-400">{res.src}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
