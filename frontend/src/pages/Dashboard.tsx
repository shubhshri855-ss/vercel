import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, GitBranch, MoreVertical, Trash2, Settings, ExternalLink, ChevronDown, Box, Database, Globe } from 'lucide-react';
import { socket } from '../api/socket';

interface Project {
  id: string;
  name: string;
  repo: string;
  framework: string;
  status: 'READY' | 'BUILDING' | 'ERROR';
  url: string;
  updatedAt: string;
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'portfolio-website',
    repo: 'shubhshri855-gmailcoms-projects/portfolio',
    framework: 'Next.js',
    status: 'READY',
    url: 'portfolio-website.vercel.app',
    updatedAt: '2d',
  },
  {
    id: '2',
    name: 'ecommerce-store',
    repo: 'shubhshri855-gmailcoms-projects/ecommerce',
    framework: 'Vite',
    status: 'BUILDING',
    url: 'ecommerce-store.vercel.app',
    updatedAt: '1m',
  }
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('vercel_mock_projects');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('vercel_mock_projects', JSON.stringify(mockProjects));
    return mockProjects;
  });
  const [search, setSearch] = useState('');
  const [currentTime, setCurrentTime] = useState(Date.now());
  
  // Dropdown state
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [isAddNewOpen, setIsAddNewOpen] = useState(false);
  const addNewRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      setOpenDropdownId(null);
      if (addNewRef.current && !addNewRef.current.contains(e.target as Node)) {
        setIsAddNewOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    
    // Update time every minute to refresh relative timestamps
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    // Listen for real-time build updates
    const onBuildStatusUpdate = (data: { id: string; status: 'READY' | 'BUILDING' | 'ERROR' }) => {
      setProjects(prev => prev.map(p => p.id === data.id ? { ...p, status: data.status } : p));
    };

    socket.on('build-status', onBuildStatusUpdate);
    return () => {
      socket.off('build-status', onBuildStatusUpdate);
    };
  }, []);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      const updatedProjects = projects.filter(p => p.id !== id);
      setProjects(updatedProjects);
      localStorage.setItem('vercel_mock_projects', JSON.stringify(updatedProjects));
    }
    setOpenDropdownId(null);
  };

  const toggleDropdown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const getRelativeTime = (timeValue: string) => {
    const timestamp = parseInt(timeValue, 10);
    // If it's not a valid timestamp (like our old mock data '2d', '1m', 'Just now'), return it as is
    if (isNaN(timestamp) || timestamp < 1000000000000) return timeValue;
    
    const diff = Math.floor((currentTime - timestamp) / 1000); // in seconds
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
  };

  const filteredProjects = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="font-sans text-gray-900">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div className="relative w-full sm:w-[320px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-md bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm transition-all shadow-sm"
            placeholder="Search repositories and projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="relative" ref={addNewRef}>
          <button
            onClick={() => setIsAddNewOpen(!isAddNewOpen)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-all w-full sm:w-auto justify-center"
          >
            Add New...
            <ChevronDown className="w-4 h-4 ml-2" />
          </button>
          
          {isAddNewOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-200 py-2 z-50">
              <button onClick={() => navigate('/new')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                <Box className="w-4 h-4 mr-3 text-gray-500" />
                Project
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                <Globe className="w-4 h-4 mr-3 text-gray-500" />
                Domain
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                <Database className="w-4 h-4 mr-3 text-gray-500" />
                Storage
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            onClick={() => navigate(`/project/${project.id}`)}
            className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all group overflow-visible flex flex-col h-[200px] relative cursor-pointer"
          >
            <div className="p-5 flex-1 flex flex-col justify-between">
              
              {/* Top part */}
              <div>
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold text-sm">
                      {/* Placeholder for framework icon */}
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900 leading-tight">
                        {project.name}
                      </h3>
                      <p className="text-[13px] text-gray-500 flex items-center mt-0.5">
                        <a href={`https://${project.url}`} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors flex items-center truncate max-w-[200px]">
                          {project.url}
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <button 
                      onClick={(e) => toggleDropdown(e, project.id)}
                      className="text-gray-400 hover:text-black opacity-0 group-hover:opacity-100 transition-all p-1 rounded-md hover:bg-gray-100 focus:opacity-100"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {openDropdownId === project.id && (
                      <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-10" onClick={e => e.stopPropagation()}>
                        <a href={`https://${project.url}`} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit
                        </a>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                          <Settings className="w-4 h-4 mr-2" />
                          Settings
                        </button>
                        <div className="border-t border-gray-100 my-1"></div>
                        <button 
                          onClick={() => handleDelete(project.id)}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Project
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom part */}
              <div className="flex items-center text-[13px] text-gray-500 mt-4 space-x-3 pt-4 border-t border-gray-100/0">
                <div className="flex items-center hover:text-gray-900 cursor-pointer">
                  <svg className="w-4 h-4 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  <span className="truncate max-w-[120px]">{project.repo.split('/')[1]}</span>
                </div>
                <div className="flex items-center">
                  <GitBranch className="w-3.5 h-3.5 mr-1" />
                  <span>main</span>
                </div>
                <div className="flex-1 text-right">
                  {getRelativeTime(project.updatedAt)}
                </div>
              </div>

            </div>
          </div>
        ))}
        
        {filteredProjects.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-center bg-white rounded-lg border border-dashed border-gray-300">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-500 max-w-sm text-sm">We couldn't find any projects matching your search.</p>
          </div>
        )}
      </div>


    </div>
  );
};

export default Dashboard;
