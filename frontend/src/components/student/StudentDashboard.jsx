import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Search, Target, TrendingUp, AlertCircle, FileText, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import axios from 'axios';
import { useAnalysis } from '../../context/AnalysisContext';
import AnalysisLoader from '../ui/AnalysisLoader';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:8000';

export default function StudentDashboard() {
  const { analysisData, setAnalysisData } = useAnalysis();
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState(analysisData?.targetRole || 'Software Engineer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Calculate dynamic metrics if data exists
  const readiness = analysisData ? Math.round(analysisData.gap_analysis?.readiness_score || 0) : 0;
  const missingSkills = analysisData?.gap_analysis?.missing_skills || [];
  const missingCount = missingSkills.length;
  const coveredSkills = analysisData?.gap_analysis?.covered_skills || [];
  const coveredCount = coveredSkills.length;
  
  // Extract top 5 trending from actual jobs
  const allTrendingKeys = analysisData ? Object.keys(analysisData.gap_analysis?.skill_demand || {}) : [];
  const trendingSkills = allTrendingKeys
    .sort((a, b) => analysisData.gap_analysis.skill_demand[b].demand_score - analysisData.gap_analysis.skill_demand[a].demand_score)
    .slice(0, 5);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file && !analysisData) {
      setError('Please upload your syllabus PDF or TXT to begin.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      // 1. Upload
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        await axios.post(`${API_BASE_URL}/upload`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      // 2. Analyze
      const analysisForm = new FormData();
      analysisForm.append('query', targetRole);
      const result = await axios.post(`${API_BASE_URL}/analyze`, analysisForm);
      
      // Save to global persistent context
      setAnalysisData({
        ...result.data,
        targetRole: targetRole,
        timestamp: new Date().toISOString()
      });
      
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Upload & Analyze
          </h1>
          <p className="text-slate-400 mt-2">See how your current skills map to {targetRole} roles.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Upload Area */}
        <Card className="lg:col-span-2 p-8 border-blue-500/20 shadow-lg shadow-blue-500/5">
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2 text-white">
              <FileText className="text-blue-400" /> Syllabus Configuration
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-400 mb-2">Curriculum Document (PDF/TXT)</label>
                <div className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors h-14 ${file ? 'border-green-500/50 bg-green-500/5' : 'border-slate-700 bg-slate-900/50 hover:border-blue-500/50'}`}>
                  <label className="text-sm font-medium cursor-pointer w-full text-center flex items-center justify-center gap-2">
                    {file ? (
                      <><CheckCircle className="w-4 h-4 text-green-400"/> <span className="text-green-400 truncate max-w-[200px]">{file.name}</span></>
                    ) : (
                      <><Upload className="w-4 h-4 text-blue-400"/> <span className="text-blue-400">Choose File</span></>
                    )}
                    <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.txt" disabled={loading} />
                  </label>
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-400 mb-2">Target Industry Role</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    disabled={loading}
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 outline-none h-14 transition-all focus:border-blue-500"
                    placeholder="e.g. Data Scientist"
                  />
                </div>
              </div>
            </div>

            {error && (
              <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="text-red-400 text-sm bg-red-900/20 p-4 rounded-xl border border-red-900/50 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </motion.div>
            )}

            <div className="pt-2">
              <Button onClick={handleAnalyze} disabled={loading || (!file && !analysisData)} className="w-full py-4 text-lg font-bold tracking-wide">
                Analyze Curriculum Gap
              </Button>
            </div>
          </div>
        </Card>

        {/* Side Stats - Dynamic if data exists, empty state otherwise */}
        <div className="space-y-6">
          <Card className="p-6 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-slate-400 text-sm font-medium">Readiness Score</p>
                <p className="text-4xl font-bold text-white mt-1">
                  {analysisData ? <span className="text-green-400">{readiness}%</span> : <span className="text-slate-600">--</span>}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-center">
                <Target className={`${analysisData ? 'text-green-400' : 'text-slate-500'} w-6 h-6`} />
              </div>
            </div>
            {analysisData && (
              <div className="w-full bg-slate-800 h-1.5 mt-4 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${readiness}%` }} className="h-full bg-green-500" />
              </div>
            )}
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 text-center">
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Missing</p>
              <p className="text-3xl font-bold text-red-400">{analysisData ? missingCount : '--'}</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Covered</p>
              <p className="text-3xl font-bold text-blue-400">{analysisData ? coveredCount : '--'}</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Loading State Overlay / Area */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full pt-8 overflow-hidden"
          >
            <Card className="p-12 border-blue-500/30 bg-blue-950/10">
               <AnalysisLoader message={`Cross-referencing syllabus against live ${targetRole} job market postings...`} />
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Display Area (Persistent after load) */}
      <AnimatePresence>
        {!loading && analysisData && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-8 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-px bg-slate-800 flex-1" />
              <h2 className="text-sm font-bold text-slate-400 tracking-widest uppercase">Analysis Results</h2>
              <div className="h-px bg-slate-800 flex-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 border-red-900/30 bg-gradient-to-br from-red-950/20 to-transparent">
                <div className="flex items-center gap-2 mb-4">
                   <AlertCircle className="text-red-400 w-5 h-5" />
                   <h3 className="font-semibold text-white">Top Missing Skills</h3>
                </div>
                <div className="space-y-3">
                  {missingSkills.slice(0, 5).map((skill, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                      <span className="font-medium text-slate-200">{skill.skill}</span>
                      <span className="text-xs font-mono text-red-400 bg-red-400/10 px-2 py-1 rounded">Score: {skill.demand_score.toFixed(1)}</span>
                    </div>
                  ))}
                  {missingSkills.length === 0 && <p className="text-slate-500 text-sm">No missing skills detected based on the current threshold.</p>}
                </div>
              </Card>

              <Card className="p-6 border-blue-900/30 bg-gradient-to-br from-blue-950/20 to-transparent">
                 <div className="flex items-center gap-2 mb-4">
                   <TrendingUp className="text-blue-400 w-5 h-5" />
                   <h3 className="font-semibold text-white">Trending in {targetRole}</h3>
                </div>
                <div className="space-y-3">
                  {trendingSkills.map((skillKey, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                      <span className="font-medium text-slate-200">{skillKey}</span>
                      <div className="flex items-center gap-2">
                        {missingSkills.some(m => m.skill === skillKey) ? (
                           <span className="w-2 h-2 rounded-full bg-red-500" title="Missing from Syllabus" />
                        ) : (
                           <span className="w-2 h-2 rounded-full bg-green-500" title="Covered in Syllabus" />
                        )}
                        <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded">#{idx + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
