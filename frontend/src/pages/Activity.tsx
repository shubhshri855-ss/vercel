import React from 'react';
import { Activity as ActivityIcon, GitBranch, Terminal, Globe } from 'lucide-react';

export const Activity: React.FC = () => {
  const events = [
    { type: 'deploy', project: 'portfolio', message: 'Deployment successful', time: '10 minutes ago', icon: <Globe className="w-4 h-4 text-emerald-500" /> },
    { type: 'push', project: 'portfolio', message: 'Pushed to main (87c05d7)', time: '12 minutes ago', icon: <GitBranch className="w-4 h-4 text-blue-500" /> },
    { type: 'build', project: 'ecommerce-clone', message: 'Build started', time: '1 hour ago', icon: <Terminal className="w-4 h-4 text-orange-500" /> },
    { type: 'deploy', project: 'ecommerce-clone', message: 'Deployment failed', time: '2 hours ago', icon: <ActivityIcon className="w-4 h-4 text-red-500" /> },
  ];

  return (
    <div className="max-w-[1000px] mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Activity</h1>
        <p className="text-gray-500 mt-2">Audit logs and recent events across your account.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        {events.map((ev, idx) => (
          <div key={idx} className={`p-4 flex items-center justify-between hover:bg-gray-50 transition-colors ${idx !== 0 ? 'border-t border-gray-100' : ''}`}>
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                {ev.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  <span className="font-semibold">{ev.project}</span>: {ev.message}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">Triggered by shubhshri855</p>
              </div>
            </div>
            <span className="text-xs text-gray-400">{ev.time}</span>
          </div>
        ))}
        
        <div className="p-4 border-t border-gray-200 bg-gray-50 text-center">
          <button className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
            Load More Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default Activity;
