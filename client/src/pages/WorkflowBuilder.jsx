import React, { useState, useCallback } from 'react';
import ReactFlow, { 
  addEdge, 
  Background, 
  Controls, 
  MiniMap,
  useNodesState,
  useEdgesState,
  Panel
} from 'reactflow';
import 'reactflow/dist/style.css';
import { TriggerNode, AgentNode, ActionNode } from '../components/WorkflowNodes';
import { Save, Play, Plus, Trash2 } from 'lucide-react';

const nodeTypes = {
  trigger: TriggerNode,
  agent: AgentNode,
  action: ActionNode,
};

const initialNodes = [
  { 
    id: '1', 
    type: 'trigger', 
    position: { x: 250, y: 0 }, 
    data: { label: 'New Lead' } 
  },
  { 
    id: '2', 
    type: 'agent', 
    position: { x: 250, y: 150 }, 
    data: { agentType: 'research', description: 'Analyze company & profile' } 
  },
  { 
    id: '3', 
    type: 'agent', 
    position: { x: 250, y: 300 }, 
    data: { agentType: 'scoring', description: 'Score lead out of 100' } 
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3', animated: true },
];

const WorkflowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const addNode = (type, data) => {
    const newNode = {
      id: (nodes.length + 1).toString(),
      type,
      position: { x: 250, y: nodes.length * 150 },
      data,
    };
    setNodes((nds) => nds.concat(newNode));
  };

  return (
    <div className="h-[calc(100vh-200px)] glass rounded-3xl overflow-hidden relative border border-white/5">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#1e293b" gap={20} />
        <Controls />
        <MiniMap 
          nodeColor={(n) => n.type === 'trigger' ? '#6366f1' : '#334155'}
          maskColor="rgba(15, 23, 42, 0.7)"
          className="bg-slate-900 border border-white/10 rounded-xl"
        />
        
        <Panel position="top-right" className="flex gap-3">
          <button className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-xl border border-white/10 hover:bg-slate-700 transition-all">
            <Save size={18} />
            <span>Save Workflow</span>
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition-all">
            <Play size={18} />
            <span>Publish</span>
          </button>
        </Panel>

        <Panel position="left" className="glass p-4 rounded-2xl flex flex-col gap-4 m-4">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Components</h4>
          <div className="space-y-2">
            <button 
              onClick={() => addNode('agent', { agentType: 'outreach', description: 'Generate personalized email' })}
              className="flex items-center gap-3 w-full px-4 py-2 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition-all text-sm border border-transparent hover:border-white/10"
            >
              <Plus size={16} />
              <span>Outreach Agent</span>
            </button>
            <button 
              onClick={() => addNode('agent', { agentType: 'proposal', description: 'Create mini proposal' })}
              className="flex items-center gap-3 w-full px-4 py-2 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition-all text-sm border border-transparent hover:border-white/10"
            >
              <Plus size={16} />
              <span>Proposal Agent</span>
            </button>
            <button 
              onClick={() => addNode('action', { actionType: 'email', description: 'Send outreach email' })}
              className="flex items-center gap-3 w-full px-4 py-2 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white transition-all text-sm border border-transparent hover:border-white/10"
            >
              <Plus size={16} />
              <span>Email Sender</span>
            </button>
          </div>
          <hr className="border-white/5" />
          <button className="flex items-center gap-3 w-full px-4 py-2 rounded-xl text-red-400 hover:bg-red-400/10 transition-all text-sm">
            <Trash2 size={16} />
            <span>Clear Canvas</span>
          </button>
        </Panel>
      </ReactFlow>
    </div>
  );
};

export default WorkflowBuilder;
