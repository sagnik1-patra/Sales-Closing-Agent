const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  industry: { type: String },
  companySize: { type: String },
  website: { type: String },
  painPoint: { type: String },
  budget: { type: String },
  status: { 
    type: String, 
    enum: ['New Lead', 'Contacted', 'Interested', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'],
    default: 'New Lead' 
  },
  category: { type: String, enum: ['Hot', 'Warm', 'Cold'], default: 'Cold' },
  score: { type: Number, default: 0 },
  scoringReason: { type: String },
  urgencyLevel: { type: String },
  recommendedNextAction: { type: String },
  source: { type: String },
  lastContactedDate: { type: Date },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', leadSchema);
