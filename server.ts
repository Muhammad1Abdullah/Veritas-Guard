import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '5mb' }));

// Lazy GoogleGenAI client builder
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set in environment.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Primary Multi-Stage Verification Pipeline Endpoint
app.post('/api/analyze-offer', async (req, res) => {
  try {
    const { text, channel, offerType } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length < 15) {
      return res.status(400).json({
        error: 'Please provide at least 15 characters of the offer text or description.',
      });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Return structured fallback analysis based on rule heuristics
      const fallbackResult = generateHeuristicAnalysis(text, channel, offerType);
      return res.json(fallbackResult);
    }

    const systemPrompt = `You are a Senior Financial Fraud Forensic Investigator and Consumer Protection Specialist for the SEC, FTC, and international financial regulators.
Your task is to analyze user-submitted loan offers, investment schemes, and advertisements using a rigorous Multi-Stage AI Verification Pipeline.

Analyze the input text through these explicit stages:
STAGE 1 - Red Flag Extraction: Scan for specific red flag indicators (Guaranteed high returns with zero risk, artificial urgency/pressure, upfront advance fees/insurance/tax before loan payout, unverifiable company/anonymous contact, requests for crypto/giftcards/cashapp, unrealistic daily/monthly interest, recruitment pyramid structures, remote desktop software requests). Extract verbatim quotes from the text.
STAGE 2 - Scam Typology & Classification: Determine if this matches known scam typologies (e.g. Advance-Fee Loan Fraud, High-Yield Investment Program/Ponzi, Pyramid/MLM Scheme, Imposter Broker / Pig Butchering, Recovery Scam, Phishing / Identity Theft Loan, or Regulated Legitimate Offer).
STAGE 3 - Financial Reality Benchmarking: Compare advertised rates/terms with real-world regulatory norms (e.g. Fed funds rate, S&P 500 historic 8-10% annual returns vs impossible daily compounding, Truth in Lending APR disclosures, origination fee deducted from loan vs upfront out-of-pocket wire).
STAGE 4 - Scoring & Action Plan: Calculate a Risk Score from 0 to 100 (where 0 = completely safe/legitimate, 100 = blatant confirmed scam). Formulate exact high-priority safety actions, counter-questions to ask the promoter, and relevant regulatory reporting authorities.

Be objective, extremely precise, cite exact quotes from the provided text, and provide high-value consumer protection advice.`;

    const userPrompt = `Analyze the following financial offer text submitted by a consumer:
Channel Source: ${channel || 'Unknown'}
User-Specified Category: ${offerType || 'Auto-detect'}

--- OFFER TEXT START ---
${text}
--- OFFER TEXT END ---

Perform the complete multi-stage fraud and legitimacy analysis and return structured JSON conforming to the schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedOfferType: {
              type: Type.STRING,
              description: 'e.g. personal_business_loan, crypto_forex_trading, high_yield_investment, mlm_pyramid_referral, task_ecommerce_job, recovery_refund, general_financial',
            },
            overallVerdict: {
              type: Type.STRING,
              description: 'One of: SCAM_CONFIRMED, HIGH_RISK_SUSPICIOUS, CAUTION_UNVERIFIED, LIKELY_LEGITIMATE',
            },
            riskScore: {
              type: Type.INTEGER,
              description: 'Score from 0 (safest) to 100 (extreme scam risk)',
            },
            headlineVerdict: {
              type: Type.STRING,
              description: 'Short impactful verdict phrase (e.g. "Severe Advance-Fee Loan Fraud Trap", "High-Probability Ponzi Scheme", "Regulated Commercial Loan Offer")',
            },
            executiveSummary: {
              type: Type.STRING,
              description: 'A 2-4 sentence executive forensic summary explaining why this offer is dangerous or legitimate.',
            },
            redFlags: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  category: {
                    type: Type.STRING,
                    description: 'GUARANTEED_RETURNS, PRESSURE_URGENCY, UPFRONT_FEES, UNVERIFIED_IDENTITY, UNOFFICIAL_CHANNELS, UNREALISTIC_RATES, PYRAMID_RECRUITMENT, PAYMENT_ANOMALY, REMOTE_ACCESS, OTHER',
                  },
                  title: { type: Type.STRING },
                  severity: {
                    type: Type.STRING,
                    description: 'CRITICAL, HIGH, MEDIUM, LOW',
                  },
                  quote: {
                    type: Type.STRING,
                    description: 'Exact verbatim quote from user input exhibiting this red flag',
                  },
                  explanation: {
                    type: Type.STRING,
                    description: 'Why this constitutes a scam trap or regulatory hazard',
                  },
                  regulatoryBenchmark: {
                    type: Type.STRING,
                    description: 'What legitimate regulated financial institutions actually do in contrast',
                  },
                },
                required: ['id', 'category', 'title', 'severity', 'quote', 'explanation', 'regulatoryBenchmark'],
              },
            },
            typology: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                confidenceScore: { type: Type.INTEGER },
                description: { type: Type.STRING },
                typicalModusOperandi: { type: Type.STRING },
                commonAlias: { type: Type.STRING },
              },
              required: ['name', 'confidenceScore', 'description', 'typicalModusOperandi', 'commonAlias'],
            },
            financialComparisons: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  metric: { type: Type.STRING },
                  offeredClaim: { type: Type.STRING },
                  industryStandard: { type: Type.STRING },
                  isAnomalous: { type: Type.BOOLEAN },
                  hazardNotes: { type: Type.STRING },
                },
                required: ['metric', 'offeredClaim', 'industryStandard', 'isAnomalous', 'hazardNotes'],
              },
            },
            positiveLegitimacyIndicators: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Legitimate indicators found if any (e.g. Registered NMLS/SEC CIK, standard Truth-in-Lending APR range, no upfront payment requested)',
            },
            actionableNextSteps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  priority: {
                    type: Type.STRING,
                    description: 'IMMEDIATE, RECOMMENDED, OPTIONAL',
                  },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  authorityLink: { type: Type.STRING },
                },
                required: ['id', 'priority', 'title', 'description'],
              },
            },
            counterQuestionsToAsk: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3-5 tactical questions the user can ask the promoter to expose the fraud',
            },
            reportingAuthorities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  authority: { type: Type.STRING },
                  jurisdiction: { type: Type.STRING },
                  purpose: { type: Type.STRING },
                  portalUrl: { type: Type.STRING },
                },
                required: ['authority', 'jurisdiction', 'purpose', 'portalUrl'],
              },
            },
          },
          required: [
            'detectedOfferType',
            'overallVerdict',
            'riskScore',
            'headlineVerdict',
            'executiveSummary',
            'redFlags',
            'typology',
            'financialComparisons',
            'positiveLegitimacyIndicators',
            'actionableNextSteps',
            'counterQuestionsToAsk',
            'reportingAuthorities',
          ],
        },
      },
    });

    const parsedJson = JSON.parse(response.text || '{}');
    const risk = Math.max(0, Math.min(100, parsedJson.riskScore ?? 80));

    const finalResult = {
      ...parsedJson,
      id: 'analysis-' + Date.now(),
      analyzedAt: new Date().toISOString(),
      rawText: text,
      offerChannel: channel || 'other',
      riskScore: risk,
      legitimacyScore: 100 - risk,
    };

    return res.json(finalResult);
  } catch (error: any) {
    console.error('Error analyzing offer via Gemini:', error);
    // Fallback to robust heuristic model to guarantee uninterrupted UI
    const fallbackResult = generateHeuristicAnalysis(
      req.body.text || '',
      req.body.channel,
      req.body.offerType
    );
    return res.json(fallbackResult);
  }
});

// Follow-Up AI Fraud Investigator Chat Endpoint
app.post('/api/ask-investigator', async (req, res) => {
  try {
    const { question, offerText, previousAnalysis, history } = req.body;

    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: 'Question is required.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        answer: `As an automated scam investigator: Always remember that legitimate lenders never ask for advance fees or gift cards, and no legitimate investment guarantees high returns without risk. If someone is pushing you for personal documents or funds, cease all contact and consult the official SEC or FTC consumer protection registries.`,
      });
    }

    const chatPrompt = `You are an elite Senior Financial Fraud Investigator assisting a consumer who is evaluating a potentially fraudulent loan or investment offer.
Here is the context of the offer they previously analyzed:

--- OFFER CONTEXT ---
${offerText ? offerText.slice(0, 1500) : 'N/A'}
--- PREVIOUS VERDICT ---
${previousAnalysis ? JSON.stringify(previousAnalysis).slice(0, 1500) : 'N/A'}

User's Question: "${question}"

Provide a direct, practical, and highly actionable response. Point out specific warning signs, tell the user exactly what to do or not do, advise on how to verify credentials with official regulatory bodies (SEC, FINRA, CFPB, FTC, NMLS, FCA), and warn against common traps like recovery scams, remote-access apps (AnyDesk, TeamViewer), or fake wire certificates.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: chatPrompt,
    });

    return res.json({
      answer: response.text || 'Unable to generate response at this moment.',
    });
  } catch (err: any) {
    console.error('Error in ask-investigator:', err);
    res.status(500).json({
      error: 'Failed to process inquiry with fraud investigator.',
      answer:
        'A technical issue occurred while connecting to the investigation AI. Rule of thumb: If you are asked to pay money to receive money or guaranteed returns, it is almost certainly a scam.',
    });
  }
});

// Rule-based heuristic fallback generator
function generateHeuristicAnalysis(text: string, channel: string, category: string) {
  const lower = text.toLowerCase();
  const redFlags: any[] = [];
  let riskScore = 30;

  if (lower.includes('guarantee') || lower.includes('100% profit') || lower.includes('risk-free') || lower.includes('zero risk')) {
    riskScore += 25;
    redFlags.push({
      id: 'rf-guarantee',
      category: 'GUARANTEED_RETURNS',
      title: 'Guaranteed Returns / Zero-Risk Claim',
      severity: 'CRITICAL',
      quote: text.match(/(guarantee[^\.\n]*|100%[^\.\n]*|risk-free[^\.\n]*|zero risk[^\.\n]*)/i)?.[0] || 'Guaranteed returns / risk-free',
      explanation: 'All real financial investments carry market risk. Claiming guaranteed high returns with zero risk is a hallmark of Ponzi schemes and fraudulent solicitations.',
      regulatoryBenchmark: 'SEC Rule 156 and FINRA regulations strictly prohibit promising guaranteed investment profits.',
    });
  }

  if (lower.includes('upfront') || lower.includes('insurance fee') || lower.includes('processing fee') || lower.includes('gift card') || lower.includes('cashapp') || lower.includes('advance fee')) {
    riskScore += 30;
    redFlags.push({
      id: 'rf-upfront',
      category: 'UPFRONT_FEES',
      title: 'Advance Upfront Fee Demand Before Payout',
      severity: 'CRITICAL',
      quote: text.match(/([^\.\n]*(upfront|fee|insurance|gift card|cashapp|advance)[^\.\n]*)/i)?.[0] || 'Upfront fee requested',
      explanation: 'Legitimate lenders deduct legitimate loan fees directly from loan proceeds upon disbursement; they never demand out-of-pocket fees via gift cards, P2P apps, or crypto.',
      regulatoryBenchmark: 'Federal Trade Commission (FTC) advance-fee loan fraud warning: It is illegal for lenders to charge before giving you a loan.',
    });
  }

  if (lower.includes('urgent') || lower.includes('hours') || lower.includes('limited') || lower.includes('expires') || lower.includes('spots left')) {
    riskScore += 15;
    redFlags.push({
      id: 'rf-urgency',
      category: 'PRESSURE_URGENCY',
      title: 'High-Pressure Urgency & Artificial Time Limit',
      severity: 'HIGH',
      quote: text.match(/([^\.\n]*(urgent|expires|hours|limited|spots)[^\.\n]*)/i)?.[0] || 'Urgent / limited time offer',
      explanation: 'Scammers create artificial deadlines to panic victims into acting before they can research company credentials or consult family.',
      regulatoryBenchmark: 'Regulated credit contracts provide a statutory 3-day right of rescission / cooling-off period.',
    });
  }

  if (lower.includes('telegram') || lower.includes('whatsapp') || lower.includes('@gmail.com') || lower.includes('dm admin')) {
    riskScore += 20;
    redFlags.push({
      id: 'rf-channel',
      category: 'UNOFFICIAL_CHANNELS',
      title: 'Informal / Unencrypted Messaging Channel',
      severity: 'HIGH',
      quote: text.match(/([^\.\n]*(telegram|whatsapp|@gmail\.com|dm admin)[^\.\n]*)/i)?.[0] || 'Telegram/WhatsApp contact',
      explanation: 'Legitimate financial institutions communicate through registered domain emails and secure portals, not anonymous messaging apps or personal Gmail addresses.',
      regulatoryBenchmark: 'Financial institutions must comply with SEC/FINRA electronic communications archiving standards.',
    });
  }

  if (lower.includes('recruit') || lower.includes('referral') || lower.includes('matrix') || lower.includes('level 1') || lower.includes('downline')) {
    riskScore += 20;
    redFlags.push({
      id: 'rf-pyramid',
      category: 'PYRAMID_RECRUITMENT',
      title: 'Multi-Tier Referral / Pyramid Structure',
      severity: 'HIGH',
      quote: text.match(/([^\.\n]*(recruit|referral|matrix|level|downline)[^\.\n]*)/i)?.[0] || 'Referral recruitment rewards',
      explanation: 'When income is primarily generated from recruiting new participants rather than genuine product sales, it constitutes an illegal pyramid scheme.',
      regulatoryBenchmark: 'FTC guidelines classify schemes dependent on recruitment over product value as illegal pyramid schemes.',
    });
  }

  riskScore = Math.min(100, Math.max(10, riskScore));

  const verdict = riskScore >= 75 ? 'SCAM_CONFIRMED' : riskScore >= 50 ? 'HIGH_RISK_SUSPICIOUS' : riskScore >= 30 ? 'CAUTION_UNVERIFIED' : 'LIKELY_LEGITIMATE';

  return {
    id: 'analysis-' + Date.now(),
    analyzedAt: new Date().toISOString(),
    rawText: text,
    offerChannel: channel || 'other',
    detectedOfferType: category || 'general_financial',
    overallVerdict: verdict,
    riskScore,
    legitimacyScore: 100 - riskScore,
    headlineVerdict: riskScore >= 70 ? 'High-Risk Fraudulent Financial Scheme' : 'Suspicious Financial Solicitation',
    executiveSummary: `This solicitation exhibits ${redFlags.length} significant fraud indicators including ${redFlags.map(r => r.title).join(', ')}. Extreme caution is advised before transmitting personal data, banking credentials, or funds.`,
    redFlags,
    typology: {
      name: lower.includes('loan') ? 'Advance-Fee Loan Scam' : lower.includes('crypto') ? 'High-Yield Investment Program (HYIP)' : 'Unlicensed Financial Scheme',
      confidenceScore: 85,
      description: 'A predatory scheme designed to solicit upfront fees or deposits under fraudulent promises of quick payouts.',
      typicalModusOperandi: 'Promises immediate funds or unrealistic returns, demands advance fees through non-refundable methods, then disappears.',
      commonAlias: 'Advance-Fee Fraud / HYIP / Matrix Trap',
    },
    financialComparisons: [
      {
        metric: 'Upfront Payment',
        offeredClaim: 'Demands out-of-pocket wire or gift card before release',
        industryStandard: 'Legitimate lenders deduct fees from proceeds at closing',
        isAnomalous: true,
        hazardNotes: 'Never pay upfront fees to obtain a loan.',
      },
      {
        metric: 'Advertised Returns',
        offeredClaim: 'Guaranteed high yield or zero-risk interest',
        industryStandard: 'Market averages 5-10% annually with inherent risk',
        isAnomalous: true,
        hazardNotes: 'Guaranteed returns above risk-free rates do not exist.',
      },
    ],
    positiveLegitimacyIndicators: [],
    actionableNextSteps: [
      {
        id: 'step-1',
        priority: 'IMMEDIATE',
        title: 'Cease All Communication Immediately',
        description: 'Do not transfer funds, send gift cards, or provide identification documents or banking PINs.',
      },
      {
        id: 'step-2',
        priority: 'IMMEDIATE',
        title: 'Verify Entity on Official Government Registers',
        description: 'Check FINRA BrokerCheck (brokercheck.finra.org) or SEC EDGAR database to confirm if the entity is legally registered.',
        authorityLink: 'https://brokercheck.finra.org/',
      },
      {
        id: 'step-3',
        priority: 'RECOMMENDED',
        title: 'File an Official Scam Report',
        description: 'Submit an incident report to the Federal Trade Commission (reportfraud.ftc.gov) or FBI IC3 (ic3.gov).',
        authorityLink: 'https://reportfraud.ftc.gov/',
      },
    ],
    counterQuestionsToAsk: [
      'What is your Central Registration Depository (CRD) or NMLS registration license number?',
      'Which federally insured depository bank holds your client escrow accounts?',
      'Can you provide a formal prospectus and audited financial statements filed with the regulatory authority?',
    ],
    reportingAuthorities: [
      {
        authority: 'Federal Trade Commission (FTC)',
        jurisdiction: 'United States',
        purpose: 'Consumer fraud, deceptive loan practices, advance-fee scams',
        portalUrl: 'https://reportfraud.ftc.gov/',
      },
      {
        authority: 'FBI Internet Crime Complaint Center (IC3)',
        jurisdiction: 'United States / Global',
        purpose: 'Cyber fraud, wire fraud, crypto investment schemes',
        portalUrl: 'https://www.ic3.gov/',
      },
      {
        authority: 'SEC Investor Protection / TCR',
        jurisdiction: 'United States / Securities',
        purpose: 'Unregistered securities, Ponzi schemes, fake brokerages',
        portalUrl: 'https://www.sec.gov/tcr',
      },
    ],
  };
}

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Loan/Investment Legitimacy Checker running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
