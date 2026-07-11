import React, { useState } from 'react';
import { Settings as SettingsIcon, Users, CreditCard, Shield, Webhook, Trash2 } from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('General');

  const tabs = [
    { name: 'General', icon: <SettingsIcon className="w-4 h-4 mr-2" /> },
    { name: 'Members', icon: <Users className="w-4 h-4 mr-2" /> },
    { name: 'Billing', icon: <CreditCard className="w-4 h-4 mr-2" /> },
    { name: 'Security', icon: <Shield className="w-4 h-4 mr-2" /> },
    { name: 'Webhooks', icon: <Webhook className="w-4 h-4 mr-2" /> },
  ];

  return (
    <div className="max-w-[1000px] mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Settings</h1>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-[200px] shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.name 
                    ? 'bg-gray-100 text-gray-900' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'General' && (
            <div className="space-y-8">
              
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Account Name</h3>
                  <p className="text-sm text-gray-500 mb-4">This is your account's display name.</p>
                  <input type="text" defaultValue="shubhshri855" className="w-full max-w-md px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black text-sm" />
                </div>
                <div className="bg-gray-50 px-6 py-3 flex justify-between items-center">
                  <span className="text-sm text-gray-500">Please use 32 characters at maximum.</span>
                  <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-900 transition-colors">Save</button>
                </div>
              </div>

              <div className="bg-white border border-red-200 rounded-lg overflow-hidden shadow-sm">
                <div className="p-6 border-b border-red-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Delete Account</h3>
                  <p className="text-sm text-gray-500 mb-4">Permanently remove your Personal Account and all of its contents from the Vercel platform. This action is not reversible.</p>
                </div>
                <div className="bg-red-50 px-6 py-3 flex justify-end items-center">
                  <button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors flex items-center">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Account
                  </button>
                </div>
              </div>

            </div>
          )}

          {activeTab !== 'General' && (
            <div className="bg-white border border-gray-200 rounded-lg p-16 text-center shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{activeTab} Settings</h3>
              <p className="text-gray-500">This section is currently being updated. Please check back later.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
