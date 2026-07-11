import React from 'react';
import { Search, Box, MessageSquare, Database, ArrowRight } from 'lucide-react';

export const Integrations: React.FC = () => {
  const integrations = [
    { name: 'Slack', description: 'Get Vercel deployment notifications in Slack.', icon: <MessageSquare className="w-8 h-8 text-blue-500" /> },
    { name: 'Supabase', description: 'Automatically manage Postgres credentials.', icon: <Database className="w-8 h-8 text-emerald-500" /> },
    { name: 'GitHub', description: 'Connect repositories and enable CI/CD.', icon: <Box className="w-8 h-8 text-gray-800" /> },
    { name: 'Linear', description: 'Sync Vercel preview links with Linear issues.', icon: <ArrowRight className="w-8 h-8 text-indigo-500" /> },
  ];

  return (
    <div className="max-w-[1000px] mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Integrations</h1>
          <p className="text-gray-500 mt-2">Connect Vercel to your favorite tools and services.</p>
        </div>
        <button className="px-4 py-2 bg-black text-white rounded-md text-sm font-medium hover:bg-gray-900 transition-colors">
          Browse Marketplace
        </button>
      </div>

      <div className="mb-6 relative">
        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
        <input 
          type="text" 
          placeholder="Search integrations..." 
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map(int => (
          <div key={int.name} className="border border-gray-200 rounded-lg p-6 bg-white hover:border-gray-300 transition-colors flex items-start space-x-4 cursor-pointer group">
            <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
              {int.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-900">{int.name}</h3>
                <button className="text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">Add</button>
              </div>
              <p className="text-sm text-gray-500">{int.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Integrations;
