require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Lead = require('./models/Lead');
const Workflow = require('./models/Workflow');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sales-agent');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Lead.deleteMany({});
    await Workflow.deleteMany({});

    // Create Admin User
    const admin = new User({
      name: 'Admin User',
      email: 'admin@salesai.com',
      password: 'password123',
      role: 'admin'
    });
    await admin.save();
    console.log('Admin user created');

    // Create Sample Leads
    const leads = [
      { name: 'Elon Musk', company: 'SpaceX', email: 'elon@spacex.com', industry: 'Aerospace', status: 'New Lead', category: 'Hot', score: 95, painPoint: 'Scaling production' },
      { name: 'Tim Cook', company: 'Apple', email: 'tim@apple.com', industry: 'Technology', status: 'Interested', category: 'Hot', score: 88, painPoint: 'Supply chain automation' },
      { name: 'Satya Nadella', company: 'Microsoft', email: 'satya@microsoft.com', industry: 'Software', status: 'Contacted', category: 'Warm', score: 72, painPoint: 'AI integration' }
    ];
    await Lead.insertMany(leads);
    console.log('Sample leads created');

    // Create Sample Workflow
    const workflow = new Workflow({
      name: 'Standard Outreach Flow',
      description: 'Research lead, score them, and generate outreach.',
      nodes: [
        { id: '1', type: 'trigger', position: { x: 250, y: 0 }, data: { label: 'New Lead' } },
        { id: '2', type: 'agent', position: { x: 250, y: 150 }, data: { agentType: 'research', description: 'Analyze company & profile' } },
        { id: '3', type: 'agent', position: { x: 250, y: 300 }, data: { agentType: 'scoring', description: 'Score lead out of 100' } },
        { id: '4', type: 'agent', position: { x: 250, y: 450 }, data: { agentType: 'outreach', description: 'Generate personalized email' } }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2', animated: true },
        { id: 'e2-3', source: '2', target: '3', animated: true },
        { id: 'e3-4', source: '3', target: '4', animated: true }
      ],
      createdBy: admin._id
    });
    await workflow.save();
    console.log('Sample workflow created');

    console.log('Seeding completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
