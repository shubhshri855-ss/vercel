import React from 'react';
import { Zap, Server, Activity, ArrowUpRight } from 'lucide-react';

export const Usage: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Usage</h1>
          <p className="text-gray-500 mt-2">Current billing cycle: Jul 1 - Jul 31</p>
        </div>
        <button className="px-4 py-2 bg-black text-white rounded-md text-sm font-medium hover:bg-gray-900 transition-colors">
          Manage Billing
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Bandwidth</h3>
            <Activity className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">1.2 GB</p>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2 mt-4">
            <div className="bg-black h-1.5 rounded-full" style={{ width: '1.2%' }}></div>
          </div>
          <p className="text-xs text-gray-500">1.2 GB of 100 GB included</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Edge Requests</h3>
            <Zap className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">2,450</p>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2 mt-4">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '5%' }}></div>
          </div>
          <p className="text-xs text-gray-500">2,450 of limit (no limit on Hobby)</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Serverless Invokes</h3>
            <Server className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">340</p>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2 mt-4">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '0.3%' }}></div>
          </div>
          <p className="text-xs text-gray-500">340 of 100,000 included</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm bg-gradient-to-br from-purple-50 to-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-purple-900">Upgrade to Pro</h3>
            <ArrowUpRight className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-sm text-purple-800 mb-3">Get higher limits, team collaboration, and more.</p>
          <button className="text-sm font-semibold text-purple-600 hover:text-purple-800">View Plans →</button>
        </div>

      </div>

    </div>
  );
};

export default Usage;
