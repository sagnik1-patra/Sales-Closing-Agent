const WorkflowRun = require('../models/WorkflowRun');
const Lead = require('../models/Lead');
const AgentOutput = require('../models/AgentOutput');
const { runAgent } = require('./aiAgents');

const executeWorkflow = async (workflowRunId) => {
  try {
    const workflowRun = await WorkflowRun.findById(workflowRunId).populate('workflowId');
    const lead = await Lead.findById(workflowRun.leadId);
    
    workflowRun.status = 'running';
    workflowRun.logs.push(`Starting workflow execution for lead: ${lead.name}`);
    await workflowRun.save();

    const nodes = workflowRun.workflowId.nodes;
    const edges = workflowRun.workflowId.edges;

    // Simple sequential execution for now (finding start node and following edges)
    // In a real app, this would be a topological sort or a recursive traversal
    let currentNodeId = nodes.find(n => n.type === 'trigger' || n.data.type === 'trigger')?.id;
    
    if (!currentNodeId && nodes.length > 0) {
      currentNodeId = nodes[0].id; // Fallback to first node
    }

    while (currentNodeId) {
      const node = nodes.find(n => n.id === currentNodeId);
      if (!node) break;

      const nodeStatus = workflowRun.nodeStatuses.find(ns => ns.nodeId === node.id);
      if (nodeStatus) {
        nodeStatus.status = 'running';
        nodeStatus.startedAt = new Date();
        await workflowRun.save();
      }

      workflowRun.logs.push(`Executing node: ${node.data.label || node.id}`);
      
      let output = null;
      try {
        // Map node type to agent type
        const agentTypeMap = {
          'researchNode': 'research',
          'scoringNode': 'scoring',
          'outreachNode': 'outreach',
          'proposalNode': 'proposal',
          'predictionNode': 'prediction'
        };

        const agentType = agentTypeMap[node.type] || node.data.agentType;
        
        if (agentType) {
          output = await runAgent(agentType, lead);
          
          // Save output to AgentOutput collection
          const agentOutput = new AgentOutput({
            workflowRunId: workflowRun._id,
            leadId: lead._id,
            agentType,
            content: output
          });
          await agentOutput.save();

          // Update lead status if it's a scoring agent
          if (agentType === 'scoring') {
            lead.score = output.score;
            lead.category = output.category;
            lead.scoringReason = output.reason;
            await lead.save();
          }
        } else {
          output = { message: 'Node executed' };
        }

        if (nodeStatus) {
          nodeStatus.status = 'completed';
          nodeStatus.output = output;
          nodeStatus.completedAt = new Date();
        }
      } catch (err) {
        workflowRun.logs.push(`Error in node ${node.id}: ${err.message}`);
        if (nodeStatus) {
          nodeStatus.status = 'failed';
          nodeStatus.error = err.message;
        }
        workflowRun.status = 'failed';
        await workflowRun.save();
        return;
      }

      // Find next node
      const edge = edges.find(e => e.source === currentNodeId);
      currentNodeId = edge ? edge.target : null;
      
      await workflowRun.save();
    }

    workflowRun.status = 'completed';
    workflowRun.completedAt = new Date();
    workflowRun.logs.push('Workflow execution completed successfully.');
    await workflowRun.save();

  } catch (err) {
    console.error('Workflow Engine Error:', err);
  }
};

module.exports = { executeWorkflow };
