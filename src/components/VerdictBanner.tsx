import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Info,
  Flame,
  Award,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { ScamAnalysisResult } from '../types';

interface VerdictBannerProps {
  result: ScamAnalysisResult;
}

export const VerdictBanner: React.FC<VerdictBannerProps> = ({ result }) => {
  const { overallVerdict, riskScore, headlineVerdict, executiveSummary, typology, redFlags } = result;

  const isScam = overallVerdict === 'SCAM_CONFIRMED';
  const isHighRisk = overallVerdict === 'HIGH_RISK_SUSPICIOUS';
  const isCaution = overallVerdict === 'CAUTION_UNVERIFIED';
  const isLegitimate = overallVerdict === 'LIKELY_LEGITIMATE';

  // Determine styling based on verdict
  let bgGradient = 'from-rose-600 via-red-600 to-rose-700';
  let badgeColor = 'bg-rose-100 text-rose-800 border-rose-200';
  let gaugeColor = '#e11d48'; // rose-600
  let icon = <ShieldAlert className="h-7 w-7 text-white" />;
  let verdictText = 'CONFIRMED SCAM / EXTREME RISK';

  if (isHighRisk) {
    bgGradient = 'from-amber-600 via-orange-600 to-amber-700';
    badgeColor = 'bg-amber-100 text-amber-900 border-amber-200';
    gaugeColor = '#d97706'; // amber-600
    icon = <AlertTriangle className="h-7 w-7 text-white" />;
    verdictText = 'HIGH RISK / PROBABLE SCAM';
  } else if (isCaution) {
    bgGradient = 'from-yellow-600 via-amber-600 to-yellow-700';
    badgeColor = 'bg-yellow-100 text-yellow-900 border-yellow-200';
    gaugeColor = '#ca8a04';
    icon = <Info className="h-7 w-7 text-white" />;
    verdictText = 'CAUTION / UNVERIFIED SOLICITATION';
  } else if (isLegitimate) {
    bgGradient = 'from-emerald-600 via-teal-600 to-emerald-700';
    badgeColor = 'bg-emerald-100 text-emerald-900 border-emerald-200';
    gaugeColor = '#059669'; // emerald-600
    icon = <ShieldCheck className="h-7 w-7 text-white" />;
    verdictText = 'APPARENTLY REGULATED & LEGITIMATE';
  }

  // Calculate circumference for circular gauge
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (riskScore / 100) * circumference;

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
      {/* Top Banner Accent */}
      <div className={`bg-gradient-to-r ${bgGradient} p-5 sm:p-6 text-white`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md shadow-inner">
              {icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/25 text-[11px] font-bold tracking-wider uppercase backdrop-blur-xs">
                  {verdictText}
                </span>
                <span className="text-xs text-white/80 font-mono">
                  {new Date(result.analyzedAt).toLocaleDateString()}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1 text-white">
                {headlineVerdict}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            {/* Quick alert pill */}
            <div className="rounded-xl bg-black/25 px-3 py-1.5 backdrop-blur-md border border-white/10 text-right">
              <div className="text-[10px] uppercase font-semibold text-white/80">
                Red Flags Detected
              </div>
              <div className="text-lg font-black text-white">{redFlags.length} Indicators</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Circular Risk Score Gauge (4 cols) */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-6">
          <div className="relative flex items-center justify-center">
            <svg className="h-32 w-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke="currentColor"
                strokeWidth="10"
                className="text-slate-100"
                fill="transparent"
              />
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke={gaugeColor}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-black text-slate-900 tracking-tight">
                {riskScore}%
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Scam Risk
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4 text-center">
            <div>
              <span className="text-xs font-semibold text-slate-500 block">Legitimacy Index</span>
              <span className="text-sm font-bold text-slate-800">{100 - riskScore}% / 100</span>
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <div>
              <span className="text-xs font-semibold text-slate-500 block">Confidence</span>
              <span className="text-sm font-bold text-slate-800">{typology.confidenceScore}%</span>
            </div>
          </div>
        </div>

        {/* Right: Forensic Typology & Executive Summary (8 cols) */}
        <div className="lg:col-span-8 space-y-3.5">
          {/* Typology Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Detected Typology:</span>
            <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold border ${badgeColor}`}>
              <Layers className="h-3.5 w-3.5" />
              {typology.name}
            </span>
            {typology.commonAlias && (
              <span className="text-xs text-slate-500 italic">
                (Also known as: {typology.commonAlias})
              </span>
            )}
          </div>

          {/* Executive Summary */}
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-rose-500" />
              Executive Forensic Summary
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              {executiveSummary}
            </p>
          </div>

          {/* Modus Operandi quick preview */}
          {typology.typicalModusOperandi && (
            <p className="text-xs text-slate-500 flex items-start gap-1.5">
              <strong className="font-semibold text-slate-700 shrink-0">Standard Scam Mechanics:</strong>
              <span>{typology.typicalModusOperandi}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
