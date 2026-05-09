import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Zap, Search, Mail, FileText, BarChart, Bell, Database } from 'lucide-react';

const NodeBase = ({ children, icon: Icon, title, color, selected }) => (
  <div className={`px-4 py-3 rounded-xl glass border-2 transition-all duration-200 w-48
    ${selected ? `border-${color}-500 shadow-[0_0_15px] shadow-${color}-500/20` : 'border-white/5'}
  `}>
    <div className="flex items-center gap-3 mb-2">
      <div className={`w-8 h-8 rounded-lg bg-${color}-500/20 flex items-center justify-center text-${color}-400`}>
        <Icon size={16} />
      </div>
      <span className="text-xs font-bold text-white uppercase tracking-wider">{title}</span>
    </div>
    <div className="text-[10px] text-slate-400 leading-tight">
      {children}
    </div>
  </div>
);

export const TriggerNode = memo(({ data, selected }) => (
  <div className="relative">
    <NodeBase icon={Zap} title="Trigger" color="indigo" selected={selected}>
      New lead added or imported via CSV.
    </NodeBase>
    <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-indigo-500 border-2 border-slate-900" />
  </div>
));

export const AgentNode = memo(({ data, selected }) => {
  const icons = {
    research: Search,
    scoring: BarChart,
    outreach: Mail,
    proposal: FileText,
    prediction: Zap
  };
  const Icon = icons[data.agentType] || Zap;
  const colors = {
    research: 'blue',
    scoring: 'amber',
    outreach: 'rose',
    proposal: 'emerald',
    prediction: 'violet'
  };
  const color = colors[data.agentType] || 'indigo';

  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-slate-500 border-2 border-slate-900" />
      <NodeBase icon={Icon} title={`${data.agentType} Agent`} color={color} selected={selected}>
        {data.description || `AI processing for ${data.agentType}...`}
      </NodeBase>
      <Handle type="source" position={Position.Bottom} className={`w-3 h-3 bg-${color}-500 border-2 border-slate-900`} />
    </div>
  );
});

export const ActionNode = memo(({ data, selected }) => {
  const icons = {
    email: Mail,
    crm: Database,
    notification: Bell
  };
  const Icon = icons[data.actionType] || Bell;
  
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-slate-500 border-2 border-slate-900" />
      <NodeBase icon={Icon} title={data.actionType} color="slate" selected={selected}>
        {data.description || `Automated ${data.actionType} action.`}
      </NodeBase>
    </div>
  );
});
