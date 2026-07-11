import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Box, AlignLeft, BarChart2, Zap, Activity, Shield, 
  Globe, FileCode, Link as LinkIcon, Database, HardDrive, 
  ChevronDown, GitBranch, CheckCircle2, ChevronRight,
  ExternalLink, RotateCcw
} from 'lucide-react';

export const ProjectOverview: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  // Mock project data
  const project = {
    name: 'portfolio',
    deploymentUrl: 'portfolio-r4zir1z1q-shubhshri855-gmailcoms-projects.vercel.app',
    domain: 'portfolio-silk-zeta-75.vercel.app',
    status: 'Ready',
    created: 'Jun 26 by shubhshri855-ss',
    branch: 'main',
    commit: '87c05d7 add'
  };

  const navItems = [
    { name: 'Overview', icon: <Box className="w-4 h-4 mr-3" /> },
    { name: 'Deployments', icon: <Box className="w-4 h-4 mr-3" /> },
    { name: 'Logs', icon: <AlignLeft className="w-4 h-4 mr-3" /> },
    { name: 'Analytics', icon: <BarChart2 className="w-4 h-4 mr-3" /> },
    { name: 'Speed Insights', icon: <Zap className="w-4 h-4 mr-3" /> },
    { name: 'Observability', icon: <Activity className="w-4 h-4 mr-3" />, hasArrow: true },
    { name: 'Firewall', icon: <Shield className="w-4 h-4 mr-3" />, hasArrow: true },
    { name: 'CDN', icon: <Globe className="w-4 h-4 mr-3" />, hasArrow: true },
    { name: 'Environment Variables', icon: <FileCode className="w-4 h-4 mr-3" /> },
    { name: 'Domains', icon: <LinkIcon className="w-4 h-4 mr-3" /> },
    { name: 'Connect', icon: <Database className="w-4 h-4 mr-3" />, badge: 'Beta' },
    { name: 'Integrations', icon: <Box className="w-4 h-4 mr-3" /> },
    { name: 'Storage', icon: <HardDrive className="w-4 h-4 mr-3" /> },
  ];

  return (
    <div className="flex min-h-screen bg-[#0A0A0A] text-[#EDEDED] font-sans selection:bg-[#333] selection:text-white">
      
      {/* Sidebar */}
      <aside className="w-[260px] border-r border-[#333] flex flex-col shrink-0 h-screen sticky top-0 overflow-y-auto hidden md:flex">
        {/* Sidebar Header */}
        <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-[#111] transition-colors">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-red-500 shrink-0"></div>
            <span className="text-sm font-medium truncate">shubhshri855-...</span>
            <span className="text-[10px] font-bold bg-[#333] text-[#A1A1AA] px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">Hobby</span>
          </div>
          <ChevronDown className="w-4 h-4 text-[#888] shrink-0" />
        </div>

        {/* Search */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#888] absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Find"
              className="w-full bg-[#111] border border-[#333] rounded-md py-1.5 pl-9 pr-3 text-sm focus:outline-none focus:border-[#888] focus:ring-1 focus:ring-[#888] transition-all placeholder:text-[#888]"
            />
            <div className="absolute right-2 top-2 text-[10px] border border-[#333] px-1.5 py-0.5 rounded text-[#888]">F</div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-2 space-y-0.5">
          {navItems.map((item) => (
            <div 
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center justify-between px-3 py-2 text-sm rounded-md cursor-pointer transition-colors ${
                activeTab === item.name 
                  ? 'bg-[#222] text-white' 
                  : 'text-[#A1A1AA] hover:text-[#EDEDED] hover:bg-[#111]'
              }`}
            >
              <div className="flex items-center">
                {item.icon}
                <span>{item.name}</span>
                {item.badge && (
                  <span className="ml-2 text-[10px] border border-[#333] text-[#888] px-1.5 py-0.5 rounded">{item.badge}</span>
                )}
              </div>
              {item.hasArrow && <ChevronRight className="w-4 h-4 text-[#666]" />}
            </div>
          ))}
        </nav>

        {/* User Account */}
        <div className="p-4 border-t border-[#333] mt-auto">
          <div className="flex items-center justify-between cursor-pointer hover:opacity-80 transition-opacity">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=shubh`} alt="avatar" className="w-full h-full rounded-full" />
              </div>
              <span className="text-sm text-[#A1A1AA]">shubhshri855-4959</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-[60px] border-b border-[#333] flex items-center px-6 justify-between sticky top-0 bg-[#0A0A0A]/80 backdrop-blur-md z-10">
          <div className="flex items-center space-x-2 text-sm text-[#A1A1AA]">
            <Link to="/dashboard" className="text-white hover:opacity-80">
              <svg aria-label="Vercel Logo" fill="currentColor" viewBox="0 0 76 65" height="18"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z"></path></svg>
            </Link>
            <span className="text-[#333]">/</span>
            <span className="font-medium text-white">{project.name}</span>
          </div>
          
          <div className="flex items-center">
             <div className="text-sm font-medium border-b-2 border-white pb-[22px] translate-y-[11px] px-1">
                Overview
             </div>
          </div>

          <div className="w-8"></div> {/* Spacer for alignment */}
        </header>

        {/* Content Body */}
        <div className="flex-1 p-6 lg:p-10 max-w-[1200px] mx-auto w-full overflow-y-auto">
          
          {/* Production Deployment Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h1 className="text-xl font-semibold text-white mb-4 sm:mb-0">Production Deployment</h1>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-3 py-1.5 border border-[#333] rounded-md text-sm font-medium hover:bg-[#111] transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4 mr-2" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                Repository
              </button>
              <button className="flex items-center px-3 py-1.5 border border-[#333] rounded-md text-sm font-medium hover:bg-[#111] transition-colors">
                <RotateCcw className="w-4 h-4 mr-2" />
                Instant Rollback
              </button>
              <div className="flex rounded-md overflow-hidden">
                <button className="px-4 py-1.5 bg-white text-black text-sm font-medium hover:bg-gray-200 transition-colors">
                  Visit
                </button>
                <button className="px-2 py-1.5 bg-white text-black border-l border-gray-300 hover:bg-gray-200 transition-colors">
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Deployment Card */}
          <div className="border border-[#333] rounded-xl bg-[#0A0A0A] overflow-hidden flex flex-col md:flex-row mb-6">
            
            {/* Preview Image Side */}
            <div className="md:w-[45%] lg:w-[50%] p-6 bg-gradient-to-br from-[#0a0a0a] to-[#111] border-b md:border-b-0 md:border-r border-[#333] flex items-center justify-center">
              <div className="w-full aspect-video rounded-lg overflow-hidden border border-[#333] shadow-2xl relative bg-[#050505] flex flex-col group cursor-pointer">
                {/* Simulated browser frame */}
                <div className="h-4 bg-[#111] flex items-center px-2 space-x-1.5 border-b border-[#333]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#333]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#333]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#333]"></div>
                </div>
                {/* Content */}
                <div className="flex-1 bg-gradient-to-br from-[#0B0F19] to-[#05060A] relative flex flex-col items-center justify-center p-4">
                  <div className="absolute inset-0 overflow-hidden">
                    {/* Simulated 3D elements / grid */}
                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.2 }}></div>
                  </div>
                  <div className="z-10 text-center flex flex-col items-center">
                    <span className="text-[8px] font-bold text-cyan-400 tracking-widest border border-cyan-400/30 px-2 py-0.5 rounded-full mb-3 bg-cyan-400/10">CREATIVE DEVELOPER</span>
                    <h2 className="text-3xl font-bold text-white mb-2 tracking-tight shadow-sm">Welcome<br/>To My<br/>Portfolio</h2>
                  </div>
                  {/* Floating abstract shape */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-24 h-24 border border-purple-500/30 rounded-full flex items-center justify-center rotate-45 z-0">
                    <div className="w-16 h-16 border border-cyan-500/30"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Deployment Info Side */}
            <div className="p-6 md:w-[55%] lg:w-[50%] flex flex-col justify-center space-y-6">
              
              <div>
                <p className="text-sm text-[#888] mb-1">Deployment</p>
                <div className="flex items-center justify-between group">
                  <a href={`https://${project.deploymentUrl}`} className="text-sm font-medium hover:underline truncate mr-4">
                    {project.deploymentUrl}
                  </a>
                  <button className="text-[#888] hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                    <Activity className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center text-sm text-[#888] mb-1 space-x-1">
                  <span>Domains</span>
                  <button className="hover:text-white rounded-full bg-[#333] w-4 h-4 flex items-center justify-center text-[10px] leading-none text-white">+</button>
                </div>
                <div className="flex items-center group">
                  <a href={`https://${project.domain}`} className="text-sm font-medium hover:underline truncate flex items-center">
                    {project.domain}
                    <ExternalLink className="w-3 h-3 ml-2 text-[#888]" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-y-4 gap-x-8">
                <div>
                  <p className="text-sm text-[#888] mb-1">Status</p>
                  <div className="flex items-center text-sm font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                    {project.status}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-[#888] mb-1">Created</p>
                  <div className="flex items-center text-sm">
                    <span>{project.created}</span>
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=shubh`} alt="author" className="w-4 h-4 rounded-full ml-2 bg-[#333]" />
                  </div>
                </div>

                <div>
                  <p className="text-sm text-[#888] mb-1">Source</p>
                  <div className="flex items-center text-sm space-x-2 text-[#A1A1AA]">
                    <div className="flex items-center">
                      <GitBranch className="w-3.5 h-3.5 mr-1 text-white" />
                      <span className="font-medium text-white">{project.branch}</span>
                    </div>
                    <span>-o-</span>
                    <div className="flex items-center">
                      <span>{project.commit}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Deployment Settings */}
          <div className="border border-[#333] rounded-xl bg-[#0A0A0A] p-4 flex flex-col sm:flex-row sm:items-center justify-between mb-6">
            <div className="flex flex-col mb-4 sm:mb-0">
              <div className="flex items-center space-x-3 mb-1">
                <ChevronRight className="w-4 h-4 text-[#888]" />
                <h3 className="font-medium text-white text-sm">Deployment Settings</h3>
                <span className="bg-[#111] text-[#A1A1AA] text-xs px-2 py-0.5 rounded-full border border-[#333]">4 Recommendations</span>
              </div>
              <p className="text-sm text-[#888] pl-7">To update your Production Deployment, push to the main branch.</p>
            </div>
            <div className="flex items-center space-x-2">
              <button className="flex items-center px-3 py-1.5 border border-[#333] rounded-md text-sm font-medium hover:bg-[#111] transition-colors">
                <AlignLeft className="w-4 h-4 mr-2" />
                Deployments
              </button>
              <button className="p-1.5 border border-[#333] rounded-md hover:bg-[#111] transition-colors">
                <FileCode className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Checklist */}
            <div className="border border-[#333] rounded-xl bg-[#0A0A0A] p-5 flex flex-col relative h-[180px]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-medium flex items-center space-x-2">
                  <span>Production Checklist</span>
                  <span className="bg-[#333] text-[#A1A1AA] text-[10px] px-1.5 rounded-full">1/5</span>
                </h3>
                <button className="text-[#888] hover:text-white">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-[#1A365D]/20 border border-[#2A4B7C]/30 rounded-lg p-3 mt-auto cursor-pointer hover:bg-[#1A365D]/30 transition-colors">
                <div className="flex items-center text-blue-400 text-sm font-medium">
                  <Box className="w-4 h-4 mr-2" />
                  Connect Git Repository
                  <CheckCircle2 className="w-4 h-4 ml-auto text-blue-400" />
                </div>
              </div>
            </div>

            {/* Observability */}
            <div className="border border-[#333] rounded-xl bg-[#0A0A0A] p-5 flex flex-col relative h-[180px] cursor-pointer hover:border-[#444] transition-colors group">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-medium flex items-center space-x-2">
                  <span>Observability</span>
                  <span className="text-[#888] text-xs">6h</span>
                </h3>
                <ChevronRight className="w-4 h-4 text-[#888] group-hover:text-white transition-colors" />
              </div>
              <div className="mt-auto">
                <p className="text-sm text-[#888] mb-1">Edge Requests</p>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-semibold">3</span>
                  {/* Mock Chart */}
                  <div className="flex items-end h-8 space-x-1">
                    <div className="w-1.5 bg-blue-500/20 h-full rounded-t-sm"></div>
                    <div className="w-1.5 bg-blue-500/40 h-[60%] rounded-t-sm"></div>
                    <div className="w-1.5 bg-blue-500 h-[80%] rounded-t-sm"></div>
                    <div className="w-1.5 bg-blue-500/20 h-[30%] rounded-t-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics */}
            <div className="border border-[#333] rounded-xl bg-[#0A0A0A] p-5 flex flex-col relative h-[180px] cursor-pointer hover:border-[#444] transition-colors group">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-medium">Analytics</h3>
                <ChevronRight className="w-4 h-4 text-[#888] group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1 flex items-center justify-center">
                <Activity className="w-8 h-8 text-[#333]" />
              </div>
            </div>

          </div>
          
        </div>
      </main>
    </div>
  );
};

export default ProjectOverview;
