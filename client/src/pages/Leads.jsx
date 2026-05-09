import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Upload, 
  MoreHorizontal,
  Mail,
  Zap
} from 'lucide-react';

const Leads = () => {
  const [leads] = useState([
    { id: 1, name: 'John Doe', company: 'TechCorp', email: 'john@techcorp.com', status: 'Interested', score: 85, category: 'Hot' },
    { id: 2, name: 'Sarah Smith', company: 'GlobalScale', email: 'sarah@global.com', status: 'New Lead', score: 42, category: 'Cold' },
    { id: 3, name: 'Mike Ross', company: 'Pearson Hardman', email: 'mike@ph.com', status: 'Proposal Sent', score: 92, category: 'Hot' },
    { id: 4, name: 'Harvey Specter', company: 'Pearson Hardman', email: 'harvey@ph.com', status: 'Negotiation', score: 78, category: 'Warm' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search leads, companies..." 
            className="w-full bg-slate-800/50 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-slate-800 text-slate-300 px-4 py-2 rounded-xl border border-white/5 hover:bg-slate-700 transition-all">
            <Upload size={18} />
            <span>Import CSV</span>
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition-all">
            <Plus size={18} />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-white/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Lead Details</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">AI Score</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-white/5 transition-all group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold">
                      {lead.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{lead.name}</p>
                      <p className="text-xs text-slate-500">{lead.company}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                    ${lead.status === 'Interested' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 
                      lead.status === 'New Lead' ? 'bg-slate-500/10 text-slate-400 border border-slate-500/20' : 
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}
                  `}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 w-24 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${lead.category === 'Hot' ? 'bg-rose-500' : lead.category === 'Warm' ? 'bg-amber-500' : 'bg-slate-500'}`}
                        style={{ width: `${lead.score}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-white">{lead.score}</span>
                    <Zap size={14} className={lead.category === 'Hot' ? 'text-rose-500' : 'text-slate-500'} />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all" title="Run AI Workflow">
                      <Zap size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                      <Mail size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leads;
