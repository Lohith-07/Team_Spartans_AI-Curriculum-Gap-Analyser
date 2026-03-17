import React from 'react';
import { Target, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

export default function StudentDashboard({ data }) {
  if (!data) {
    return (
      <div className="text-center mt-20 text-slate-400">
        <p className="text-xl">No analysis data available.</p>
        <p className="mt-2 text-sm">Please return to setup and analyze a syllabus first.</p>
      </div>
    );
  }

  const { readiness_score, missing_skills, covered_skills, trending_skills, insights } = data;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Student Insight Report</h1>
        <div className="flex items-center space-x-3 bg-slate-800 py-2 px-4 rounded-full border border-slate-700">
          <Target className={readiness_score > 70 ? 'text-green-400' : 'text-yellow-400'} size={24} />
          <span className="text-xl font-bold">Readiness Score:</span>
          <span className={`text-2xl font-black ${readiness_score > 70 ? 'text-green-400' : (readiness_score > 40 ? 'text-yellow-400' : 'text-red-400')}`}>
            {readiness_score}%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Missing Skills (Gap) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
            <div className="flex items-center space-x-2 mb-4">
              <AlertTriangle className="text-red-400" />
              <h2 className="text-xl font-semibold">Critical Gaps (Missing Skills)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {missing_skills.length === 0 ? (
                <p className="text-slate-400">No major gaps detected!</p>
              ) : (
                missing_skills.map((skill, idx) => (
                  <div key={idx} className="bg-slate-900 border border-red-900/30 p-4 rounded-lg flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-red-300">{skill.skill}</h3>
                      <p className="text-xs text-slate-500 mt-1">Needed in {skill.mentions} recent jobs</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${skill.demand === 'High' ? 'bg-red-900 text-red-200' : 'bg-orange-900 text-orange-200'}`}>
                      {skill.demand} Demand
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle className="text-green-400" />
              <h2 className="text-xl font-semibold">Covered Skills (You know this)</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {covered_skills.length === 0 ? (
                <p className="text-slate-400">No matching skills found.</p>
              ) : (
                covered_skills.map((skill, idx) => (
                  <span key={idx} className="bg-green-900/40 border border-green-800 text-green-300 px-3 py-1.5 rounded-full text-sm font-medium">
                    {skill.skill}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-blue-900/20 rounded-xl p-6 border border-blue-900/50 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-blue-300">Why Learn These? (Insights)</h2>
            <ul className="space-y-4">
              {insights.map((insight, idx) => (
                <li key={idx} className="flex space-x-3 text-sm text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                  <p>{insight}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="text-purple-400" />
              <h2 className="text-xl font-semibold">Trending Skills</h2>
            </div>
            <div className="space-y-3">
              {trending_skills.map((skill, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <span className="text-slate-300">{skill.skill}</span>
                  <div className="flex space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-2 h-2 rounded-full ${i < (skill.demand === 'High' ? 3 : skill.demand === 'Medium' ? 2 : 1) ? 'bg-purple-500' : 'bg-slate-700'}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
