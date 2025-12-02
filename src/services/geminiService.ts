import { Analysis } from '../types';

// ⚠️ REPLACE WITH YOUR ACTUAL GEMINI API KEY
const GEMINI_API_KEY = 'AIzaSyBFBgykl3izeYYf0LisYpA3xQeu3kBHYFM';
const GEMINI_API_URL =  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

export class GeminiService {
  private static async makeRequest(prompt: string, maxTokens: number = 8000): Promise<string> {
    try {
      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: maxTokens,
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.candidates || !data.candidates[0]?.content?.parts) {
        throw new Error('Invalid API response format');
      }

      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw error;
    }
  }

  static async extractPdfText(base64Data: string): Promise<string> {
    try {
      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [
              {
                inline_data: {
                  mime_type: 'application/pdf',
                  data: base64Data
                }
              },
              {
                text: 'Extract all text content from this PDF document. Return only the extracted text without any additional commentary.'
              }
            ]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`PDF extraction failed: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0]?.content?.parts) {
        return data.candidates[0].content.parts
          .map((part: any) => part.text || '')
          .join('\n\n');
      }

      throw new Error('No content extracted from PDF');
    } catch (error) {
      console.error('PDF Extraction Error:', error);
      throw error;
    }
  }

  static async analyzeDocument(documentText: string): Promise<Analysis> {
    const prompt = `You are an elite legal document analyzer. Analyze this document and identify ALL hidden clauses, concerning language, and potential risks.

Return ONLY valid JSON (no markdown, no code blocks):
{
  "threatLevel": "low" | "medium" | "high" | "critical",
  "threatScore": number (0-100),
  "threatScores": {
    "legal": number (0-100),
    "financial": number (0-100),
    "operational": number (0-100),
    "reputational": number (0-100)
  },
  "documentType": string,
  "quickVerdict": {
    "shouldSign": "yes" | "no" | "with_caution" | "needs_revision",
    "confidenceLevel": "high" | "medium" | "low",
    "topConcern": string,
    "actionRequired": string
  },
  "hiddenClauses": [
    {
      "title": string,
      "location": string,
      "severity": "critical" | "high" | "medium" | "low",
      "clause": string,
      "plainEnglish": string,
      "impact": string,
      "recommendation": string
    }
  ],
  "redFlags": [
    {
      "flag": string,
      "severity": "critical" | "high" | "medium",
      "explanation": string
    }
  ],
  "entities": {
    "sender": string,
    "recipient": string,
    "otherParties": [string]
  },
  "deadlines": [
    {
      "deadline": string,
      "parsedDate": string,
      "daysRemaining": number,
      "isOverdue": boolean,
      "urgencyLevel": "immediate" | "urgent" | "moderate" | "low",
      "consequence": string
    }
  ],
  "financialImpact": {
    "estimatedCost": string,
    "potentialLiability": string,
    "paymentTerms": string,
    "penalties": [string]
  },
  "keyRisks": [
    {
      "risk": string,
      "severity": "critical" | "high" | "medium" | "low",
      "category": "legal" | "financial" | "operational" | "reputational",
      "likelihood": "high" | "medium" | "low",
      "impact": string
    }
  ],
  "parties": [
    {
      "name": string,
      "role": string,
      "powerPosition": "strong" | "balanced" | "weak",
      "perspective": {
        "risks": [string],
        "benefits": [string],
        "mustNegotiate": [string]
      }
    }
  ],
  "recommendations": {
    "immediate": [string],
    "beforeSigning": [string],
    "negotiate": [string]
  },
  "summary": string
}

Document to analyze:
${documentText}`;

    const responseText = await this.makeRequest(prompt);
    
    // Clean and parse JSON
    let jsonText = responseText.trim();
    jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonText = jsonMatch[0];
    }

    return JSON.parse(jsonText);
  }

  static async chatWithDocument(
    question: string,
    analysis: Analysis,
    documentText: string
  ): Promise<string> {
    const prompt = `You are a legal expert assistant. Answer this question based on the document analysis provided.

Analysis:
${JSON.stringify(analysis, null, 2)}

Document:
${documentText.substring(0, 3000)}

User Question: ${question}

Provide a clear, helpful answer. Be conversational but professional.`;

    return await this.makeRequest(prompt, 2000);
  }
}