export type OfferChannel =
  | 'whatsapp'
  | 'telegram'
  | 'sms'
  | 'email'
  | 'instagram_tiktok'
  | 'cold_call'
  | 'website'
  | 'other';

export type OfferCategory =
  | 'personal_business_loan'
  | 'crypto_forex_trading'
  | 'high_yield_investment'
  | 'mlm_pyramid_referral'
  | 'task_ecommerce_job'
  | 'recovery_refund'
  | 'general_financial';

export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type OverallVerdict =
  | 'SCAM_CONFIRMED'
  | 'HIGH_RISK_SUSPICIOUS'
  | 'CAUTION_UNVERIFIED'
  | 'LIKELY_LEGITIMATE';

export interface RedFlagItem {
  id: string;
  category:
    | 'GUARANTEED_RETURNS'
    | 'PRESSURE_URGENCY'
    | 'UPFRONT_FEES'
    | 'UNVERIFIED_IDENTITY'
    | 'UNOFFICIAL_CHANNELS'
    | 'UNREALISTIC_RATES'
    | 'PYRAMID_RECRUITMENT'
    | 'PAYMENT_ANOMALY'
    | 'REMOTE_ACCESS'
    | 'OTHER';
  title: string;
  severity: SeverityLevel;
  quote: string;
  explanation: string;
  regulatoryBenchmark: string;
}

export interface ScamTypology {
  name: string;
  confidenceScore: number; // 0 to 100
  description: string;
  typicalModusOperandi: string;
  commonAlias: string;
}

export interface RealityCheckComparison {
  metric: string;
  offeredClaim: string;
  industryStandard: string;
  isAnomalous: boolean;
  hazardNotes: string;
}

export interface ActionableStep {
  id: string;
  priority: 'IMMEDIATE' | 'RECOMMENDED' | 'OPTIONAL';
  title: string;
  description: string;
  authorityLink?: string;
}

export interface ReportingAuthority {
  authority: string;
  jurisdiction: string;
  purpose: string;
  portalUrl: string;
}

export interface ScamAnalysisResult {
  id: string;
  analyzedAt: string;
  rawText: string;
  offerChannel: OfferChannel;
  detectedOfferType: OfferCategory;
  overallVerdict: OverallVerdict;
  riskScore: number; // 0 (safest) to 100 (maximum scam)
  legitimacyScore: number; // 100 - riskScore
  headlineVerdict: string;
  executiveSummary: string;
  redFlags: RedFlagItem[];
  typology: ScamTypology;
  financialComparisons: RealityCheckComparison[];
  positiveLegitimacyIndicators: string[];
  actionableNextSteps: ActionableStep[];
  counterQuestionsToAsk: string[];
  reportingAuthorities: ReportingAuthority[];
}

export interface PresetOffer {
  id: string;
  title: string;
  category: OfferCategory;
  channel: OfferChannel;
  preview: string;
  fullText: string;
  tag: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
