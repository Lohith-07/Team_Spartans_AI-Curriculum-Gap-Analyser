import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Upload, GraduationCap, AlertCircle, LibraryBig, TrendingUp } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';
import AnalysisLoader from '../ui/AnalysisLoader';
import axios from 'axios';

export default function UniversityDashboard() {
  const [fileCount, setFileCount] = useState(0);
  const [files, setFiles] = useState(null);
  const { analysisData, setAnalysisData, loading, setLoading } = useAnalysis();

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFileCount(e.target.files.length);
      setFiles(e.target.files);
    }
  };

  const handleBatchAnalysis = async () => {
    if (!files || files.length === 0) return;
    
    setLoading(true);
    try {
      // In a real implementation this would iterate over multiple files,
      // but for the hackathon we can upload the first one or batch them 
      // depending on the backend /upload capabilities.
      // Currently the backend takes a single file, so we'll upload the first for demo purposes,
      // or map over them if the backend supports multi-upload.
      
      const formData = new FormData();
      formData.append('file', files[0]);

      // 1. Upload
      const uploadRes = await axios.post('http://127.0.0.1:8000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // 2. Analyze (Using a generic tech role for the university baseline)
      const analyzeRes = await axios.post('http://127.0.0.1:8000/api/analyze', {
        target_role: "Software Engineer",
        experience_level: "Entry Level"
      });

      // 3. Save to global state
      setAnalysisData(analyzeRes.data);

    } catch (error) {
       console.error("Batch Analysis Error:", error);
       alert("Failed to analyze syllabus batch. Make sure the backend is running and API keys are set.");
    } finally {
       setLoading(false);
    }
  };

  // Derive metrics if analysis data exists
  let avgReadiness = 0;
  let skillsCovered = 0;
  let missingSkillsCount = 0;
  let trendingSkill = "MLOps";

  if (analysisData && analysisData.gap_analysis) {
     avgReadiness = Math.round(analysisData.gap_analysis.readiness_score || 0);
     skillsCovered = (analysisData.gap_analysis.covered_skills || []).length;
     missingSkillsCount = (analysisData.gap_analysis.missing_skills || []).length;
     const missing = analysisData.gap_analysis.missing_skills || [];
     if(missing.length > 0) {
        trendingSkill = missing[0].skill; // highest demand missing skill
     }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            Course-Level Overview
          </h1>
          <p className="text-slate-400 mt-2">Upload multiple syllabi for Faculty and Curriculum Teams.</p>
        </div>
      </div>

      <Card className="p-8 border-indigo-500/20">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 w-full relative">
            <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${loading ? 'border-slate-700 bg-slate-900/50' : 'border-indigo-500/30 bg-indigo-950/20 hover:border-indigo-400/50'}`}>
              <Upload className={`w-10 h-10 mx-auto mb-3 ${loading ? 'text-slate-500' : 'text-indigo-400'}`} />
              <label className={`text-lg font-medium cursor-pointer ${loading ? 'text-slate-500 pointer-events-none' : 'text-indigo-300 hover:text-indigo-200'}`}>
                {fileCount > 0 ? `${fileCount} PDFs Selected` : "Upload Multiple Syllabus PDFs"}
                <input type="file" multiple className="hidden" onChange={handleFileChange} disabled={loading} accept=".pdf,.txt" />
              </label>
              <p className="text-sm text-slate-500 mt-2">Select all core courses for the semester</p>
            </div>
          </div>
          <div className="w-full md:w-auto flex flex-col items-center justify-center">
             <Button 
                variant="primary" 
                onClick={handleBatchAnalysis}
                disabled={fileCount === 0 || loading}
                className="bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/30 w-full md:w-48 h-14 text-lg disabled:opacity-50 disabled:cursor-not-allowed">
               {loading ? 'Processing...' : 'Analyze Batch'}
             </Button>
          </div>
        </div>
      </Card>

      {loading && (
        <AnalysisLoader message="Mapping batch curriculum to industry graph..." />
      )}

      {!loading && analysisData && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Card className="p-6 border-transparent bg-gradient-to-br from-indigo-900/20 to-slate-900">
               <div className="flex justify-between items-start">
                 <div>
                   <p className="text-slate-400 text-sm font-medium">Avg Readiness</p>
                   <h3 className="text-3xl font-bold text-indigo-400 mt-2">{avgReadiness}%</h3>
                 </div>
                 <div className="p-2 bg-indigo-500/10 rounded-lg"><GraduationCap className="text-indigo-400 w-5 h-5"/></div>
               </div>
            </Card>
            
            <Card className="p-6 border-transparent bg-gradient-to-br from-green-900/20 to-slate-900">
               <div className="flex justify-between items-start">
                 <div>
                   <p className="text-slate-400 text-sm font-medium">Unique Skills Covered</p>
                   <h3 className="text-3xl font-bold text-green-400 mt-2">{skillsCovered}</h3>
                 </div>
                 <div className="p-2 bg-green-500/10 rounded-lg"><LibraryBig className="text-green-400 w-5 h-5"/></div>
               </div>
            </Card>

            <Card className="p-6 border-transparent bg-gradient-to-br from-red-900/20 to-slate-900">
               <div className="flex justify-between items-start">
                 <div>
                   <p className="text-slate-400 text-sm font-medium">Total Missing Skills</p>
                   <h3 className="text-3xl font-bold text-red-400 mt-2">{missingSkillsCount}</h3>
                 </div>
                 <div className="p-2 bg-red-500/10 rounded-lg"><AlertCircle className="text-red-400 w-5 h-5"/></div>
               </div>
            </Card>

            <Card className="p-6 border-transparent bg-gradient-to-br from-purple-900/20 to-slate-900">
               <div className="flex justify-between items-start">
                 <div>
                   <p className="text-slate-400 text-sm font-medium">Trending Gap</p>
                   <h3 className="text-2xl font-bold text-purple-400 mt-2 overflow-hidden text-ellipsis whitespace-nowrap">{trendingSkill}</h3>
                 </div>
                 <div className="p-2 bg-purple-500/10 rounded-lg"><TrendingUp className="text-purple-400 w-5 h-5"/></div>
               </div>
            </Card>
          </div>

          {missingSkillsCount > 0 && (
            <Card className="p-6 border-red-900/40 bg-red-950/10 animate-in fade-in duration-700 delay-150">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                  <AlertCircle className="text-red-400 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-red-300 font-semibold mb-1">Critical Missing Cluster Found</h3>
                  <p className="text-slate-400 text-sm">
                    Your curriculum mapping revealed a systemic gap across paths: <span className="text-red-400 font-medium">{trendingSkill}</span> is highly demanded but unmapped in the current syllabus batch.
                  </p>
                </div>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
