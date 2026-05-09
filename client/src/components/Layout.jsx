import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import AIChatAssistant from './AIChatAssistant';

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-[#0f172a]">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-white">Sales Automation</h2>
            <p className="text-slate-400">Manage your leads and AI workflows</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
            </div>
          </div>
        </header>
        <div className="animate-in fade-in duration-500">
          <Outlet />
        </div>
      </main>
      <AIChatAssistant />
    </div>
  );
};

export default Layout;
