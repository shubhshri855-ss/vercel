import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, ChevronsUpDown, Check, Plus, Settings } from 'lucide-react';

export const Layout: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isTeamMenuOpen, setIsTeamMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const teamMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (teamMenuRef.current && !teamMenuRef.current.contains(event.target as Node)) {
        setIsTeamMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const navItems = [
    { name: 'Overview', path: '/dashboard' },
    { name: 'Integrations', path: '/integrations' },
    { name: 'Activity', path: '/activity' },
    { name: 'Domains', path: '/domains' },
    { name: 'Usage', path: '/usage' },
    { name: 'Settings', path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              {/* Vercel Logo */}
              <Link to="/" className="text-black hover:opacity-80 transition-opacity">
                <svg aria-label="Vercel Logo" fill="currentColor" viewBox="0 0 76 65" height="22"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z"></path></svg>
              </Link>
              
              <div className="mx-4 text-gray-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3l-8 18"/></svg>
              </div>

              {/* User/Team Context */}
              <div className="relative" ref={teamMenuRef}>
                <div 
                  className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 px-2 py-1.5 rounded-md transition-colors"
                  onClick={() => setIsTeamMenuOpen(!isTeamMenuOpen)}
                >
                  <div className="w-6 h-6 bg-gradient-to-tr from-pink-500 to-violet-500 rounded-full"></div>
                  <span className="font-medium text-sm text-gray-900">{user?.name || 'shubhshri855-gmailcoms-projects'}</span>
                  <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-1.5 py-0.5 rounded ml-2 uppercase tracking-wider hidden sm:inline-block">Hobby</span>
                  <ChevronsUpDown className="w-4 h-4 text-gray-400 ml-1 hidden sm:block" />
                </div>

                {isTeamMenuOpen && (
                  <div className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-200 py-2 z-50">
                    <div className="px-3 mb-2">
                      <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-1 px-2">Personal Account</div>
                      <button className="w-full flex items-center justify-between px-2 py-2 bg-gray-50 rounded-md transition-colors group">
                        <div className="flex items-center space-x-3">
                          <div className="w-5 h-5 bg-gradient-to-tr from-pink-500 to-violet-500 rounded-full shadow-sm"></div>
                          <span className="text-sm font-medium text-gray-900">{user?.name || 'shubhshri855'}</span>
                        </div>
                        <Check className="w-4 h-4 text-black" />
                      </button>
                    </div>
                    
                    <div className="border-t border-gray-100 my-2"></div>
                    
                    <div className="px-3">
                      <button className="w-full flex items-center px-2 py-2 hover:bg-gray-50 rounded-md transition-colors text-sm text-gray-600">
                        <Plus className="w-4 h-4 mr-3 text-gray-400" />
                        Create Team
                      </button>
                      <button className="w-full flex items-center px-2 py-2 hover:bg-gray-50 rounded-md transition-colors text-sm text-gray-600 mt-1">
                        <Settings className="w-4 h-4 mr-3 text-gray-400" />
                        Team Settings
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-gray-900 transition-colors p-1.5 border border-gray-200 rounded-md bg-white">
                <span className="text-xs px-2 flex items-center">Feedback</span>
              </button>
              <a href="https://vercel.com/changelog" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 transition-colors">
                <span className="text-sm font-medium">Changelog</span>
              </a>
              <a href="https://vercel.com/docs" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 transition-colors">
                <span className="text-sm font-medium">Help</span>
              </a>
              
              <div className="relative" ref={userMenuRef}>
                <div 
                  className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500 cursor-pointer flex items-center justify-center text-white font-bold text-xs ring-2 ring-transparent hover:ring-gray-300 transition-all"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
                </div>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center transition-colors"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="border-t border-gray-200">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`${
                    (location.pathname === item.path)
                      ? 'border-black text-black font-medium'
                      : 'border-transparent text-gray-500 hover:text-gray-900'
                  } inline-flex items-center px-1 py-3 border-b-2 text-sm transition-colors`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
