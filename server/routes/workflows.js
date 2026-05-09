const express = require('express');
const router = express.Router();
const Workflow = require('../models/Workflow');
const WorkflowRun = require('../models/WorkflowRun');

// Get all workflows
router.get('/', async (req, res) => {
  try {
    const workflows = await Workflow.find().sort({ createdAt: -1 });
    res.json(workflows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create workflow
router.post('/', async (req, res) => {
  try {
    const workflow = new Workflow(req.body);
    await workflow.save();
    res.status(201).json(workflow);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update workflow
router.put('/:id', async (req, res) => {
  try {
    const workflow = await Workflow.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(workflow);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const { executeWorkflow } = require('../services/workflowEngine');

// Run workflow (Trigger)
router.post('/:id/run', async (req, res) => {
  try {
    const { leadId } = req.body;
    const workflow = await Workflow.findById(req.params.id);
    if (!workflow) return res.status(404).json({ message: 'Workflow not found' });

    const workflowRun = new WorkflowRun({
      workflowId: workflow._id,
      leadId,
      status: 'pending',
      nodeStatuses: workflow.nodes.map(node => ({
        nodeId: node.id,
        status: 'pending'
      }))
    });
    await workflowRun.save();

    // Trigger execution asynchronously
    executeWorkflow(workflowRun._id);

    res.status(202).json(workflowRun);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
