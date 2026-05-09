const axios = require('axios');

// Mock AI Service (Fallback)
const mockAgentResponse = (type, data) => {
  const responses = {
    scoring: {
      score: 85,
      category: 'Hot',
      reason: 'Strong budget and clear pain point in industry-relevant company.',
      urgencyLevel: 'High',
      recommendedNextAction: 'Send personalized proposal immediately.'
    },
    research: {
      companySummary: `${data.company} is a leading player in ${data.industry} with a focus on digital transformation.`,
      challenges: ['Legacy system integration', 'Scaling customer support'],
      decisionMakerPersona: 'CTO or VP of Engineering',
      personalizationPoints: [`Recent expansion into ${data.industry} sector`, 'Focus on AI automation'],
      suggestedPainPoints: ['Manual lead follow-up process', 'Low conversion rates from cold outreach'],
      competitors: ['Salesforce', 'HubSpot']
    },
    outreach: {
      coldEmail: `Subject: Solving ${data.painPoint} for ${data.company}\n\nHi ${data.name},\n\nI noticed ${data.company} is scaling its ${data.industry} operations. Given your focus on AI, I thought you might be interested in how we help companies like yours solve ${data.painPoint}.\n\nBest,\nSales Agent`,
      linkedinMessage: `Hi ${data.name}, love what ${data.company} is doing in ${data.industry}. Would love to connect and share some insights on ${data.painPoint}.`,
      whatsappMessage: `Hi ${data.name}, this is from the Sales team. Just sent you an email regarding ${data.painPoint} at ${data.company}. Let me know if you have 5 mins to chat!`,
      followUpEmail: `Hi ${data.name}, just following up on my previous email. Still interested in solving ${data.painPoint}?`
    },
    proposal: {
      clientProblem: data.painPoint || 'Inefficient sales process',
      suggestedSolution: 'AI-Powered Sales Closing Agent',
      productFit: 'Automated lead research and personalized outreach',
      expectedBenefits: ['40% increase in conversion', '60% time saved on research'],
      pricingPlaceholder: '$5,000 / month',
      implementationPlan: '1. Integration (Week 1), 2. Agent Training (Week 2), 3. Go-live (Week 3)',
      cta: 'Schedule a demo here'
    },
    prediction: {
      probability: 75,
      confidence: 'High',
      reasons: ['Strong alignment with product features', 'Decision maker identified'],
      riskFactors: ['Budget approval pending', 'Competitor evaluation'],
      nextBestAction: 'Offer a 14-day free trial'
    }
  };
  return responses[type] || { message: 'Agent completed' };
};

const runAgent = async (type, leadData, apiKey = null) => {
  if (!apiKey) {
    // Delay to simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    return mockAgentResponse(type, leadData);
  }

  // Real AI implementation (Gemini/OpenAI) would go here
  // For now, we use mock even if apiKey is provided until logic is fully ready
  return mockAgentResponse(type, leadData);
};

module.exports = { runAgent };
