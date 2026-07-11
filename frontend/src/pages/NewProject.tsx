import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Box, ChevronRight, Lock, ExternalLink, ChevronDown, Terminal, CheckCircle2, Loader2, Github } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';

export const NewProject: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<any>(null);
  const [projectName, setProjectName] = useState('');
  const [framework, setFramework] = useState('Next.js');
  
  // Deployment state
  const [isDeploying, setIsDeploying] = useState(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [deploymentStatus, setDeploymentStatus] = useState<'IDLE' | 'BUILDING' | 'SUCCESS'>('IDLE');

  const [repos, setRepos] = useState<any[]>([]);
  const [needsGithubAuth, setNeedsGithubAuth] = useState(false);
  const [isLoadingRepos, setIsLoadingRepos] = useState(true);
  const { user } = useAuth();

  React.useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await apiClient.get('/projects/github/repos');
        // Map the real github API response to match our expected format
        const formattedRepos = res.data.map((r: any) => ({
          name: r.name,
          isPrivate: r.private,
          updatedAt: new Date(r.updated_at).toLocaleDateString(),
          full_name: r.full_name,
        }));
        setRepos(formattedRepos);
        setNeedsGithubAuth(false);
      } catch (err: any) {
        if (err.response?.data?.needsAuth) {
          setNeedsGithubAuth(true);
        } else {
          console.error("Failed to fetch repos", err);
        }
      } finally {
        setIsLoadingRepos(false);
      }
    };
    fetchRepos();
  }, []);

  const filteredRepos = repos.filter(repo => 
    repo.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const savedProjectsStr = localStorage.getItem('vercel_mock_projects');
  const existingDashboardProjects = savedProjectsStr ? JSON.parse(savedProjectsStr) : [];
  const importedRepoNames = existingDashboardProjects.map((p: any) => p.repo ? p.repo.split('/')[1] : p.name);

  const handleImport = (repo: any) => {
    setSelectedRepo(repo);
    setProjectName(repo.name);
  };

  const handleDeploy = () => {
    setIsDeploying(true);
    setDeploymentStatus('BUILDING');
    
    const logs = [
      "Cloning github.com/shubhshri855/" + selectedRepo.name + " (Branch: main)",
      "Cloning completed: 1.2s",
      "Analyzing source code...",
      "Installing dependencies...",
      "added 245 packages, and audited 246 packages in 3s",
      "Building project...",
      "Creating an optimized production build...",
      "Compiled successfully.",
      "Uploading build outputs...",
      "Deploying to Vercel edge network...",
      "Deployment completed successfully!"
    ];

    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < logs.length) {
        setBuildLogs(prev => [...prev, logs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
        setDeploymentStatus('SUCCESS');

        // Add to dashboard projects in localStorage
        const saved = localStorage.getItem('vercel_mock_projects');
        const existingProjects = saved ? JSON.parse(saved) : [];
        const newProj = {
          id: Date.now().toString(),
          name: projectName || selectedRepo.name,
          repo: `shubhshri855/${selectedRepo.name}`,
          framework: framework,
          status: 'READY',
          url: `${(projectName || selectedRepo.name).toLowerCase().replace(/[^a-z0-9-]/g, '-')}.vercel.app`,
          updatedAt: Date.now().toString()
        };
        localStorage.setItem('vercel_mock_projects', JSON.stringify([newProj, ...existingProjects]));

        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      }
    }, 800);
  };

  if (isDeploying) {
    return (
      <div className="max-w-[800px] mx-auto pb-20 mt-12 px-6">
        <div className="flex flex-col items-center mb-8">
          {deploymentStatus === 'BUILDING' ? (
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
          ) : (
            <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
          )}
          <h1 className="text-2xl font-bold text-gray-900">
            {deploymentStatus === 'BUILDING' ? 'Building your project...' : 'Deployment Successful!'}
          </h1>
          <p className="text-gray-500 mt-2">
            {deploymentStatus === 'BUILDING' ? 'Please wait while we set up your environment.' : 'Redirecting you to the dashboard...'}
          </p>
        </div>

        <div className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-gray-800 shadow-2xl">
          <div className="flex items-center px-4 py-3 border-b border-gray-800 bg-[#111]">
            <Terminal className="w-4 h-4 text-gray-400 mr-2" />
            <span className="text-xs font-mono text-gray-400">Build Logs</span>
          </div>
          <div className="p-4 h-[350px] overflow-y-auto font-mono text-sm">
            {buildLogs.map((log, idx) => (
              <div key={idx} className={`${
                (log || '').includes('successfully') ? 'text-green-400' : 
                (log || '').includes('error') ? 'text-red-400' : 
                'text-gray-300'
              } mb-1.5 flex`}>
                <span className="text-gray-600 mr-3 hidden sm:inline-block">16:{(idx * 15 + 12).toString().padStart(2, '0')}:{(idx * 7 + 3).toString().padStart(2, '0')}</span>
                <span>{log || ''}</span>
              </div>
            ))}
            {deploymentStatus === 'BUILDING' && (
              <div className="text-gray-500 animate-pulse mt-2">_</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (selectedRepo) {
    return (
      <div className="max-w-[1000px] mx-auto pb-20 mt-8 px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Configure Project</h1>
          <p className="text-gray-500 mt-2 text-[15px]">You're almost done. Please configure your project to deploy.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side: Repo Info */}
          <div className="w-full lg:w-[320px]">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="p-5 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Repository</h3>
                <div className="flex items-center space-x-3">
                  <svg className="w-6 h-6 text-gray-800" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" /></svg>
                  <span className="font-medium text-gray-900 truncate">shubhshri855 / {selectedRepo.name}</span>
                </div>
              </div>
              <div className="p-4 bg-gray-50 flex items-center justify-between text-sm">
                <span className="text-gray-500">Branch</span>
                <span className="font-mono bg-gray-200 px-2 py-0.5 rounded text-gray-700 text-xs">main</span>
              </div>
            </div>
          </div>

          {/* Right Side: Configuration */}
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 md:p-8">
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Name</label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Framework Preset</label>
                  <div className="relative">
                    <select
                      value={framework}
                      onChange={(e) => setFramework(e.target.value)}
                      className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm appearance-none bg-white"
                    >
                      <option>Next.js</option>
                      <option>React</option>
                      <option>Vite</option>
                      <option>Vue.js</option>
                      <option>Svelte</option>
                      <option>Other</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                      <ChevronDown className="w-4 h-4 text-gray-500" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Root Directory</label>
                  <div className="flex rounded-md shadow-sm">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm font-mono">
                      ./
                    </span>
                    <input
                      type="text"
                      className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm"
                      placeholder="e.g. src"
                    />
                  </div>
                </div>
                
                <div className="border-t border-gray-200 pt-6 mt-6">
                   <div className="flex items-center justify-between cursor-pointer group">
                     <h4 className="text-base font-medium text-gray-900 group-hover:text-black transition-colors">Build and Output Settings</h4>
                     <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                   </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                   <div className="flex items-center justify-between cursor-pointer group">
                     <h4 className="text-base font-medium text-gray-900 group-hover:text-black transition-colors">Environment Variables</h4>
                     <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                   </div>
                </div>
              </div>

            </div>
            
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
              <button
                onClick={handleDeploy}
                className="px-6 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all shadow-sm"
              >
                Deploy
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] mx-auto pb-20">
      <div className="mb-10 mt-4">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Let's build something new.</h1>
        <p className="text-gray-500 mt-2 text-[15px]">To deploy a new Project, import an existing Git Repository or get started with a Template.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Import Git Repository */}
        <div className="flex-1">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="p-5 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Import Git Repository</h2>
            </div>
            
            <div className="p-5">
              {/* GitHub Account Selector & Search */}
              <div className="flex gap-3 mb-4">
                <div className="flex items-center px-3 py-2 border border-gray-200 rounded-md bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors w-[200px]">
                  <svg className="w-5 h-5 mr-2 text-gray-800" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                  </svg>
                  <span className="text-sm font-medium truncate flex-1">{user?.name || 'GitHub'}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
                </div>
                
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm"
                  />
                </div>
              </div>

              {/* Repositories List */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {isLoadingRepos ? (
                  <div className="p-8 flex flex-col items-center justify-center text-gray-500">
                    <Loader2 className="w-8 h-8 animate-spin mb-2" />
                    <span className="text-sm">Loading repositories...</span>
                  </div>
                ) : needsGithubAuth ? (
                  <div className="p-8 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Github className="w-8 h-8 text-gray-600" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Connect your GitHub account</h3>
                    <p className="text-sm text-gray-500 mb-6 max-w-sm">We need access to your GitHub account to show and import your repositories.</p>
                    <a
                      href={`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/auth/github`}
                      className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-900 transition-colors shadow-sm"
                    >
                      Connect GitHub
                    </a>
                  </div>
                ) : filteredRepos.length > 0 ? (
                  <div className="max-h-[350px] overflow-y-auto">
                    {filteredRepos.map((repo, idx) => {
                      const isImported = importedRepoNames.includes(repo.name);
                      return (
                        <div key={repo.name} className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${idx !== 0 ? 'border-t border-gray-100' : ''}`}>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                              <svg className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                              </svg>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium text-sm text-gray-900">{repo.full_name || repo.name}</span>
                                {repo.isPrivate && <Lock className="w-3 h-3 text-gray-400" />}
                              </div>
                              <span className="text-xs text-gray-500">{repo.updatedAt}</span>
                            </div>
                          </div>
                          {isImported ? (
                            <div className="px-4 py-1.5 text-sm font-medium text-gray-500 bg-gray-100 border border-gray-200 rounded-md cursor-not-allowed">
                              Imported
                            </div>
                          ) : (
                            <button 
                              onClick={() => handleImport(repo)}
                              className="px-4 py-1.5 bg-white border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                            >
                              Import
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500 text-sm">
                    No repositories found matching "{searchQuery}"
                  </div>
                )}
              </div>

              {/* Missing Repo Hint */}
              <div className="mt-4 flex items-center text-sm text-gray-500">
                <span className="mr-1">Missing a repository?</span>
                <a href="#" className="text-blue-600 hover:underline flex items-center">
                  Adjust GitHub App Permissions <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex items-center">
            <div className="flex-1 border-t border-gray-200"></div>
            <div className="px-4 text-sm text-gray-400 font-medium uppercase tracking-widest">OR</div>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>
          
          <div className="mt-6">
             <a href="#" className="text-blue-600 hover:underline text-sm font-medium flex items-center">
                Import Third-Party Git Repository <ChevronRight className="w-4 h-4 ml-0.5" />
             </a>
          </div>
        </div>

        {/* Right Side: Clone Template */}
        <div className="w-full lg:w-[350px]">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm h-full">
            <div className="p-5 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Clone Template</h2>
              <a href="#" className="text-sm text-gray-500 hover:text-black transition-colors">See All</a>
            </div>
            
            <div className="p-5 grid grid-cols-2 gap-4">
              {['Next.js', 'Vite', 'React', 'Nuxt', 'Svelte', 'Gatsby'].map((template) => (
                <div key={template} className="border border-gray-200 rounded-lg p-4 hover:border-gray-400 hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between aspect-square group">
                  <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Box className="w-5 h-5 text-gray-700" />
                  </div>
                  <span className="font-medium text-sm text-gray-900">{template}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NewProject;
