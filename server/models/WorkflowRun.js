const mongoose = require('mongoose');

const workflowRunSchema = new mongoose.Schema({
  workflowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true },
  status: { type: String, enum: ['pending', 'running', 'completed', 'failed'], default: 'pending' },
  nodeStatuses: [{
    nodeId: String,
    status: { type: String, enum: ['pending', 'running', 'completed', 'failed'] },
    output: mongoose.Schema.Types.Mixed,
    error: String,
    startedAt: Date,
    completedAt: Date
  }],
  logs: [String],
  startedAt: { type: Date, default: Date.now },
  completedAt: Date
});

module.exports = mongoose.model('WorkflowRun', workflowRunSchema);
