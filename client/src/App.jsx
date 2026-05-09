import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import WorkflowBuilder from './pages/WorkflowBuilder';
import CRMPipeline from './pages/CRMPipeline';
import Emails from './pages/Emails';
import Reports from './pages/Reports';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  const isAuthenticated = true; // Placeholder for auth logic

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="leads" element={<Leads />} />
          <Route path="workflows" element={<WorkflowBuilder />} />
          <Route path="pipeline" element={<CRMPipeline />} />
          <Route path="emails" element={<Emails />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
