const mongoose = require('mongoose');

const emailSchema = new mongoose.Schema({
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true },
  subject: { type: String, required: true },
  body: { type: String, required: true },
  type: { type: String, enum: ['outreach', 'follow-up', 'proposal'], default: 'outreach' },
  status: { type: String, enum: ['draft', 'sent', 'failed'], default: 'draft' },
  sentAt: Date,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Email', emailSchema);
