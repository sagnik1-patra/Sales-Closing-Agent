import React, { useState } from 'react';
import { MoreHorizontal, Plus, Zap, Star } from 'lucide-react';

const CRMPipeline = () => {
  const stages = [
    { title: 'New Lead', color: 'slate' },
    { title: 'Contacted', color: 'blue' },
    { title: 'Interested', color: 'indigo' },
    { title: 'Proposal Sent', color: 'violet' },
    { title: 'Won', color: 'emerald' },
  ];

  const [leads] = useState([
    { id: 1, name: 'SpaceX', stage: 'New Lead', score: 95, category: 'Hot', amount: '$50,000' },
    { id: 2, name: 'Tesla', stage: 'Contacted', score: 82, category: 'Hot', amount: '$120,000' },
    { id: 3, name: 'Neuralink', stage: 'Interested', score: 75, category: 'Warm', amount: '$30,000' },
    { id: 4, name: 'Apple', stage: 'Proposal Sent', score: 98, category: 'Hot', amount: '$250,000' },
  ]);

  return (
    <div className="h-[calc(100vh-200px)] overflow-x-auto pb-4 scrollbar-hide">
      <div className="flex gap-6 min-w-max h-full">
        {stages.map((stage) => (
          <div key={stage.title} className="w-72 flex flex-col gap-4">
            <div className="flex justify-between items-center px-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-${stage.color}-500 shadow-[0_0_8px] shadow-${stage.color}-500/50`} />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">{stage.title}</h3>
                <span className="bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-full">
                  {leads.filter(l => l.stage === stage.title).length}
                </span>
              </div>
              <button className="text-slate-500 hover:text-white transition-all">
                <Plus size={16} />
              </button>
            </div>

            <div className="flex-1 bg-slate-900/30 rounded-2xl p-3 border border-white/5 space-y-4 overflow-y-auto">
              {leads.filter(l => l.stage === stage.title).map((lead) => (
                <div key={lead.id} className="glass p-4 rounded-xl border border-white/5 hover:border-white/10 hover:translate-y-[-2px] transition-all cursor-grab active:cursor-grabbing group">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider
                      ${lead.category === 'Hot' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'}
                    `}>
                      {lead.category}
                    </span>
                    <button className="text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{lead.name}</h4>
                  <p className="text-xs text-slate-400 mb-4">{lead.amount}</p>
                  
                  <div className="flex justify-between items-center pt-3 border-t border-white/5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span>{lead.score}</span>
                    </div>
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-indigo-500 flex items-center justify-center text-[10px] text-white font-bold">
                        <Zap size={10} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {leads.filter(l => l.stage === stage.title).length === 0 && (
                <div className="h-24 border-2 border-dashed border-white/5 rounded-xl flex items-center justify-center">
                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Drop here</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CRMPipeline;
