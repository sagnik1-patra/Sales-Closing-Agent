# AI Sales Closing Agent

A full-stack, n8n-style workflow automation platform for SaaS/B2B sales teams. Built with React, Node.js, and AI-powered agents.

## Features
- **Visual Workflow Builder**: Design AI automations using a node-based canvas (React Flow).
- **Multi-Agent System**: Specialized agents for Research, Scoring, Outreach, and Proposals.
- **CRM Kanban Board**: Track deals through stages with drag-and-drop functionality.
- **Premium Dashboard**: Real-time conversion analytics and lead tracking.
- **AI Chat Assistant**: Get instant sales advice and lead insights.
- **Mock AI Support**: Fully functional with mock responses, ready for Gemini/OpenAI API keys.

## Tech Stack
- **Frontend**: React, Tailwind CSS v4, React Flow, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB, JWT Auth.
- **AI**: Prompt-based agents (modular service).

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### 1. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sales-agent
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_key (optional)
```
Seed the database:
```bash
node seed.js
```
Start the server:
```bash
npm start
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Usage
1. Login with `admin@salesai.com` / `password123`.
2. Go to **Workflows** to see the standard automation.
3. Visit **Leads** to run workflows on specific leads.
4. Use the **CRM Pipeline** to move leads through the sales funnel.
5. Click the **Sparkles** icon in the bottom right to talk to your Sales AI.
