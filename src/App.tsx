/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { OfferInputSection } from './components/OfferInputSection';
import { AnalysisLoadingStage } from './components/AnalysisLoadingStage';
import { VerdictBanner } from './components/VerdictBanner';
import { InteractiveTextHighlighter } from './components/InteractiveTextHighlighter';
import { RedFlagsList } from './components/RedFlagsList';
import { FinancialRealityCheck } from './components/FinancialRealityCheck';
import { SafetyActionPlan } from './components/SafetyActionPlan';
import { ScamInvestigatorChat } from './components/ScamInvestigatorChat';
import { ScamEducationHub } from './components/ScamEducationHub';
import { AuditReportModal } from './components/AuditReportModal';
import {
  OfferChannel,
  OfferCategory,
  PresetOffer,
  ScamAnalysisResult,
} from './types';
import { SAMPLE_PRESETS } from './data/presets';
import {
  ShieldAlert,
  AlertCircle,
  FileCheck,
  CheckCircle2,
  Sparkles,
  ArrowDown,
  Lock,
} from 'lucide-react';

export default function App() {
  const [inputText, setInputText] = useState(SAMPLE_PRESETS[0].fullText);
  const [channel, setChannel] = useState<OfferChannel>(SAMPLE_PRESETS[0].channel);
  const [offerType, setOfferType] = useState<OfferCategory>(SAMPLE_PRESETS[0].category);

  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ScamAnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [selectedFlagId, setSelectedFlagId] = useState<string | null>(null);
  const [isEducationOpen, setIsEducationOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const handleSelectPreset = (preset: PresetOffer) => {
    setInputText(preset.fullText);
    setChannel(preset.channel);
    setOfferType(preset.category);
    setErrorMessage(null);
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setSelectedFlagId(null);
    setErrorMessage(null);
  };

  const handleAnalyze = async () => {
    if (!inputText || inputText.trim().length < 15) {
      setErrorMessage('Please provide at least 15 characters of the offer text.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setSelectedFlagId(null);

    try {
      const response = await fetch('/api/analyze-offer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: inputText,
          channel,
          offerType,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to complete verification pipeline.');
      }

      const data: ScamAnalysisResult = await response.json();
      setAnalysisResult(data);

      // Smooth scroll to results
      setTimeout(() => {
        const resultsEl = document.getElementById('verification-results-container');
        resultsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      console.error('Verification analysis error:', err);
      setErrorMessage(err.message || 'An error occurred during verification.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectRedFlag = (flagId: string) => {
    setSelectedFlagId(flagId);
    const element = document.getElementById(`red-flag-card-${flagId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Navbar */}
      <Navbar
        onOpenEducation={() => setIsEducationOpen(true)}
        onPrintReport={() => setIsReportOpen(true)}
        onReset={handleReset}
        hasResult={Boolean(analysisResult)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Introduction */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200/60 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <span>Multi-Stage AI Forensic Verification Pipeline</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Loan & Investment Scheme <span className="text-indigo-600">Legitimacy Checker</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Paste suspicious loan offers, WhatsApp crypto bots, "guaranteed return" ads, or SMS messages to instantly evaluate fraud indicators, Ponzi structures, advance-fee traps, and regulatory benchmarks.
          </p>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm text-rose-800 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold block">Verification Notice:</strong>
              {errorMessage}
            </div>
          </div>
        )}

        {/* Input Section */}
        <OfferInputSection
          inputText={inputText}
          setInputText={setInputText}
          channel={channel}
          setChannel={setChannel}
          offerType={offerType}
          setOfferType={setOfferType}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
          onSelectPreset={handleSelectPreset}
        />

        {/* Loading Pipeline State */}
        {isLoading && <AnalysisLoadingStage />}

        {/* Analysis Results Display */}
        {analysisResult && !isLoading && (
          <div id="verification-results-container" className="space-y-8 animate-fadeIn">
            {/* Verdict Banner with Gauge & Executive Summary */}
            <VerdictBanner result={analysisResult} />

            {/* Interactive Forensic Text Highlighting */}
            <InteractiveTextHighlighter
              rawText={analysisResult.rawText}
              redFlags={analysisResult.redFlags}
              selectedFlagId={selectedFlagId}
              onSelectRedFlag={handleSelectRedFlag}
            />

            {/* Two-Column Grid: Red Flags Breakdown & Financial Reality Benchmarks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Stage 1: Extracted Red Flags List */}
              <RedFlagsList
                redFlags={analysisResult.redFlags}
                positiveIndicators={analysisResult.positiveLegitimacyIndicators}
                selectedFlagId={selectedFlagId}
                onSelectFlag={setSelectedFlagId}
              />

              {/* Stage 3: Financial Reality Check & Market Comparisons */}
              <FinancialRealityCheck
                comparisons={analysisResult.financialComparisons}
              />
            </div>

            {/* Stage 4: Actionable Safety Protocol & Checklist */}
            <SafetyActionPlan
              steps={analysisResult.actionableNextSteps}
              counterQuestions={analysisResult.counterQuestionsToAsk}
              authorities={analysisResult.reportingAuthorities}
            />

            {/* Follow-Up AI Fraud Investigator Chat */}
            <ScamInvestigatorChat analysisResult={analysisResult} />
          </div>
        )}
      </main>

      {/* Educational Knowledge Hub Modal */}
      <ScamEducationHub
        isOpen={isEducationOpen}
        onClose={() => setIsEducationOpen(false)}
      />

      {/* Printable Audit Report Modal */}
      {analysisResult && (
        <AuditReportModal
          result={analysisResult}
          isOpen={isReportOpen}
          onClose={() => setIsReportOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 space-y-1">
          <div className="flex items-center justify-center gap-1 font-semibold text-slate-700">
            <Lock className="h-3.5 w-3.5 text-indigo-600" />
            <span>VeritasGuard Financial Consumer Protection Framework</span>
          </div>
          <p>
            Powered by multi-stage Gemini AI forensics, modeled after SEC, FTC, FINRA, and CFPB compliance guidelines.
          </p>
        </div>
      </footer>
    </div>
  );
}
