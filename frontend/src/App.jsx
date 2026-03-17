import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnalysisProvider } from './context/AnalysisContext';

// Pages
import LandingPage from './pages/LandingPage';
import RoleSelection from './pages/RoleSelection';

// Layous
import StudentLayout from './components/student/StudentLayout';
import UniversityLayout from './components/university/UniversityLayout';

// Student Components
import StudentDashboard from './components/student/StudentDashboard';
import StudentAnalysis from './components/student/StudentAnalysis';
import PersonalizedReport from './components/student/PersonalizedReport';
import CompareRoles from './components/student/CompareRoles';

// University Components
import UniversityDashboard from './components/university/UniversityDashboard';
import UniversityAnalysis from './components/university/UniversityAnalysis';

function App() {
  return (
    <AnalysisProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/role-selection" element={<RoleSelection />} />

          {/* Student Flow */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<Navigate to="setup" replace />} />
            <Route path="setup" element={<StudentDashboard />} />
            <Route path="analysis" element={<StudentAnalysis />} />
            <Route path="report" element={<PersonalizedReport />} />
            <Route path="compare" element={<CompareRoles />} />
          </Route>

          {/* University Flow */}
          <Route path="/university" element={<UniversityLayout />}>
            <Route index element={<Navigate to="setup" replace />} />
            <Route path="setup" element={<UniversityDashboard />} />
            <Route path="analysis" element={<UniversityAnalysis />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AnalysisProvider>
  );
}

export default App;
