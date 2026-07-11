import React, { useState } from 'react';
import { Globe, Plus, CheckCircle2, AlertCircle } from 'lucide-react';

export const Domains: React.FC = () => {
  const [domain, setDomain] = useState('');

  return (
    <div className="max-w-[1000px] mx-auto py-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Domains</h1>
          <p className="text-gray-500 mt-2">Manage your custom domains and SSL certificates.</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Domain</h3>
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="mywebsite.com" 
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black shadow-sm"
          />
          <button className="px-6 py-2 bg-black text-white rounded-md text-sm font-medium hover:bg-gray-900 transition-colors shadow-sm flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add
          </button>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-4">Configured Domains</h3>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
              <Globe className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 flex items-center">
                portfolio-shubh.vercel.app
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-2" />
              </p>
              <p className="text-xs text-gray-500 mt-0.5">Assigned to: portfolio • Vercel Domain</p>
            </div>
          </div>
          <button className="text-sm text-gray-500 hover:text-black">Edit</button>
        </div>
        
        <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-t border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center border border-red-100">
              <Globe className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 flex items-center">
                mycustomdomain.com
                <AlertCircle className="w-3.5 h-3.5 text-red-500 ml-2" />
              </p>
              <p className="text-xs text-red-500 mt-0.5">Invalid Configuration • Missing A Record</p>
            </div>
          </div>
          <button className="text-sm text-gray-500 hover:text-black">Edit</button>
        </div>
      </div>
    </div>
  );
};

export default Domains;
