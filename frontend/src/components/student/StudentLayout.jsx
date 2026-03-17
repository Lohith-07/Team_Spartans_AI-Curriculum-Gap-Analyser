import React from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart2, FileText, GitCompare, UserCircle, Briefcase } from 'lucide-react';

export default function StudentLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navLinks = [
    { name: 'Dashboard', path: '/student/setup', icon: LayoutDashboard },
    { name: 'Analysis', path: '/student/analysis', icon: BarChart2 },
    { name: 'Report', path: '/student/report', icon: FileText },
    { name: 'Compare Roles', path: '/student/compare', icon: GitCompare },
  ];

  const getPageTitle = () => {
    const current = navLinks.find(link => location.pathname.includes(link.path));
    return current ? current.name : 'Student Portal';
  };

  return (
    <div className="flex h-screen bg-[#0B1220] text-gray-200 font-sans selection:bg-indigo-500/30 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#111827] border-r border-gray-800 flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-sm tracking-wide text-white leading-tight">
            AI Curriculum<br/>Gap Analyzer
          </span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-4">Menu</div>
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname.includes(link.path);
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-500/10 text-indigo-400 font-medium' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                }`}
              >
                <Icon size={18} className={isActive ? "text-indigo-400" : "text-gray-500"} />
                <span className="text-sm">{link.name}</span>
              </NavLink>
            )
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0B1220]">
        {/* Top Navbar */}
        <header className="h-16 border-b border-gray-800 bg-[#111827] flex items-center justify-between px-8 shrink-0">
          <h1 className="text-lg font-semibold text-white">{getPageTitle()}</h1>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/role-selection')}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors bg-gray-800/50 hover:bg-gray-800 px-3 py-1.5 rounded-md border border-gray-700"
            >
              Switch Role
            </button>
            <div className="h-6 w-px bg-gray-700" />
            <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <span className="text-sm font-medium text-gray-300">Student User</span>
              <UserCircle className="w-8 h-8 text-gray-400" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto relative">
          <div className="p-8 max-w-7xl mx-auto min-h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
