import React, { createContext, useContext, useState, useEffect } from 'react';

const AnalysisContext = createContext(null);

export const useAnalysis = () => {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return context;
};

export const AnalysisProvider = ({ children }) => {
  // Try to load initial state from local storage
  const loadInitialState = () => {
    try {
      const savedState = localStorage.getItem('curriculumAnalysisState');
      if (savedState) {
        return JSON.parse(savedState);
      }
    } catch (e) {
      console.error("Failed to load state from local storage:", e);
    }
    return null;
  };

  const [analysisData, setAnalysisData] = useState(loadInitialState);

  // Sync state to local storage whenever it changes
  useEffect(() => {
    if (analysisData) {
      try {
        localStorage.setItem('curriculumAnalysisState', JSON.stringify(analysisData));
      } catch (e) {
        console.error("Failed to save state to local storage:", e);
      }
    } else {
      localStorage.removeItem('curriculumAnalysisState');
    }
  }, [analysisData]);

  const clearAnalysis = () => {
    setAnalysisData(null);
  };

  return (
    <AnalysisContext.Provider value={{ analysisData, setAnalysisData, clearAnalysis }}>
      {children}
    </AnalysisContext.Provider>
  );
};
