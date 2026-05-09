const mongoose = require('mongoose');

const agentOutputSchema = new mongoose.Schema({
  workflowRunId: { type: mongoose.Schema.Types.ObjectId, ref: 'WorkflowRun' },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true },
  agentType: { 
    type: String, 
    enum: ['scoring', 'research', 'outreach', 'proposal', 'followup', 'prediction'],
    required: true 
  },
  content: { type: mongoose.Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AgentOutput', agentOutputSchema);
