import React from 'react';
import { 
  Users, 
  Flame, 
  Mail, 
  CheckCircle, 
  TrendingUp,
  Clock
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Leads', value: '1,284', icon: Users, color: 'indigo' },
    { label: 'Hot Leads', value: '156', icon: Flame, color: 'rose' },
    { label: 'Emails Generated', value: '4,120', icon: Mail, color: 'blue' },
    { label: 'Deals Won', value: '42', icon: CheckCircle, color: 'emerald' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-300">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-${stat.color}-500/10 blur-3xl -mr-8 -mt-8 rounded-full`} />
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center text-${stat.color}-400`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
              <TrendingUp size={14} />
              <span>+12.5% from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-white">Conversion Analytics</h3>
            <select className="bg-slate-800 border-none text-slate-400 text-sm rounded-lg px-3 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-3 px-4">
            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-indigo-500/20 hover:bg-indigo-500/40 transition-all duration-500 rounded-t-lg" 
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] text-slate-500">Day {i+1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { text: 'AI Research Agent completed for SpaceX', time: '2m ago', color: 'blue' },
              { text: 'Proposal sent to Tesla Inc.', time: '15m ago', color: 'emerald' },
              { text: 'New Lead: Blue Origin (Hot)', time: '1h ago', color: 'rose' },
              { text: 'Follow-up scheduled for Neuralink', time: '3h ago', color: 'amber' },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4">
                <div className={`w-2 h-2 rounded-full mt-2 bg-${activity.color}-400 shadow-[0_0_8px] shadow-${activity.color}-400/50`} />
                <div>
                  <p className="text-sm text-slate-300 leading-relaxed">{activity.text}</p>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-1">
                    <Clock size={10} />
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
