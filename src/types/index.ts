export interface Analysis {
  threatLevel: 'low' | 'medium' | 'high' | 'critical';
  threatScore: number;
  threatScores: {
    legal: number;
    financial: number;
    operational: number;
    reputational: number;
  };
  documentType: string;
  quickVerdict: {
    shouldSign: 'yes' | 'no' | 'with_caution' | 'needs_revision';
    confidenceLevel: 'high' | 'medium' | 'low';
    topConcern: string;
    actionRequired: string;
  };
  hiddenClauses: HiddenClause[];
  redFlags: RedFlag[];
  entities: {
    sender: string;
    recipient: string;
    otherParties: string[];
  };
  deadlines: Deadline[];
  financialImpact: {
    estimatedCost: string;
    potentialLiability: string;
    paymentTerms: string;
    penalties: string[];
  };
  keyRisks: Risk[];
  parties: Party[];
  recommendations: {
    immediate: string[];
    beforeSigning: string[];
    negotiate: string[];
  };
  summary: string;
}

export interface HiddenClause {
  title: string;
  location: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  clause: string;
  plainEnglish: string;
  impact: string;
  recommendation: string;
}

export interface RedFlag {
  flag: string;
  severity: 'critical' | 'high' | 'medium';
  explanation: string;
}

export interface Deadline {
  deadline: string;
  parsedDate: string;
  daysRemaining: number;
  isOverdue: boolean;
  urgencyLevel: 'immediate' | 'urgent' | 'moderate' | 'low';
  consequence: string;
}

export interface Risk {
  risk: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: 'legal' | 'financial' | 'operational' | 'reputational';
  likelihood: 'high' | 'medium' | 'low';
  impact: string;
}

export interface Party {
  name: string;
  role: string;
  powerPosition: 'strong' | 'balanced' | 'weak';
  perspective: {
    risks: string[];
    benefits: string[];
    mustNegotiate: string[];
  };
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface HistoryItem {
  id: number;
  timestamp: string;
  documentType: string;
  threatScore: number;
  threatLevel: string;
  summary: string;
  fullAnalysis: Analysis;
  documentText: string;
}