import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { GraduationCap, BarChart, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UniversityLayout() {
  const navigate = useNavigate();
  
  const navLinks = [
    { name: 'Upload & Overview', path: '/university/setup', icon: GraduationCap },
    { name: 'Analysis & Suggestions', path: '/university/analysis', icon: BarChart },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans selection:bg-indigo-500/30">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col"
      >
        <div className="p-6 border-b border-slate-800">
          <button 
            onClick={() => navigate('/role-selection')}
            className="flex items-center text-xs font-semibold text-slate-400 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-3 h-3 mr-1" /> Change Role
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              U
            </div>
            <span className="font-bold text-lg tracking-wide text-white">University View</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => 
                  `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-inner' 
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
                  }`
                }
              >
                <Icon size={18} />
                <span className="font-medium text-sm">{link.name}</span>
              </NavLink>
            )
          })}
        </nav>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto overflow-x-hidden bg-slate-950/50">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 p-8 max-w-6xl mx-auto min-h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
