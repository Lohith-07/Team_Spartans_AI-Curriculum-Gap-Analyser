import React from 'react';
import { GitCompare, Lightbulb, BookX } from 'lucide-react';

export default function UniversityDashboard({ data }) {
  if (!data) {
    return (
      <div className="text-center mt-20 text-slate-400">
        <p className="text-xl">No analysis data available.</p>
        <p className="mt-2 text-sm">Please return to setup and analyze a syllabus first.</p>
      </div>
    );
  }

  const { taught_but_not_needed, missing_skills, ai_suggestions } = data;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold">University Curriculum Analysis</h1>
        <p className="text-slate-400 mt-2">Identify curriculum redundancies and integrate real-world demands.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Outdated Syllabus */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
          <div className="flex items-center space-x-2 mb-4">
            <BookX className="text-orange-400" />
            <h2 className="text-xl font-semibold">Taught but Rarely Needed</h2>
          </div>
          <p className="text-sm text-slate-400 mb-4">These skills are in your syllabus but rarely appeared in recent job descriptions.</p>
          <div className="flex flex-wrap gap-2">
            {taught_but_not_needed.length === 0 ? (
              <p className="text-slate-500 italic">No outdated skills detected.</p>
            ) : (
              taught_but_not_needed.map((skill, idx) => (
                <span key={idx} className="bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-sm">
                  {skill}
                </span>
              ))
            )}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="bg-indigo-900/20 rounded-xl p-6 border border-indigo-900/50 shadow-lg flex flex-col h-full">
          <div className="flex items-center space-x-2 mb-4">
            <Lightbulb className="text-indigo-400" />
            <h2 className="text-xl font-semibold">AI Curriculum Suggestions</h2>
          </div>
          <ul className="space-y-4 flex-1">
            {ai_suggestions.length === 0 ? (
              <p className="text-slate-400">Your curriculum appears highly aligned!</p>
            ) : (
              ai_suggestions.map((suggestion, idx) => (
                <li key={idx} className="flex space-x-3 text-sm text-indigo-200">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                  <p>{suggestion}</p>
                </li>
              ))
            )}
          </ul>
        </div>

      </div>

      {/* Curriculum vs Industry Map */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
        <div className="flex items-center space-x-2 mb-6">
          <GitCompare className="text-blue-400" />
          <h2 className="text-xl font-semibold">Industry Gap Radar</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="py-3 px-4 text-sm font-medium text-slate-400">Industry Required Skill</th>
                <th className="py-3 px-4 text-sm font-medium text-slate-400">Job Mentions</th>
                <th className="py-3 px-4 text-sm font-medium text-slate-400">Demand Level</th>
                <th className="py-3 px-4 text-sm font-medium text-slate-400 text-right">Status in Curriculum</th>
              </tr>
            </thead>
            <tbody>
              {missing_skills.map((skill, idx) => (
                <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="py-4 px-4 font-medium text-white">{skill.skill}</td>
                  <td className="py-4 px-4 text-slate-300">{skill.mentions} postings</td>
                  <td className="py-4 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${skill.demand === 'High' ? 'bg-red-900/50 text-red-300 border border-red-800' : 'bg-orange-900/50 text-orange-300 border border-orange-800'}`}>
                      {skill.demand}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-red-400 font-medium tracking-wide text-sm">MISSING</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  );
}
