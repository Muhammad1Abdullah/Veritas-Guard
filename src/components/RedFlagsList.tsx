import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Clock,
  Coins,
  CreditCard,
  UserX,
  MessageCircle,
  TrendingUp,
  Users,
  Lock,
  ChevronDown,
  ChevronUp,
  Scale,
  Quote,
  CheckCircle2,
} from 'lucide-react';
import { RedFlagItem, SeverityLevel } from '../types';

interface RedFlagsListProps {
  redFlags: RedFlagItem[];
  positiveIndicators?: string[];
  selectedFlagId?: string | null;
  onSelectFlag?: (flagId: string) => void;
}

const CATEGORY_ICONS: Record<string, any> = {
  GUARANTEED_RETURNS: Coins,
  PRESSURE_URGENCY: Clock,
  UPFRONT_FEES: CreditCard,
  UNVERIFIED_IDENTITY: UserX,
  UNOFFICIAL_CHANNELS: MessageCircle,
  UNREALISTIC_RATES: TrendingUp,
  PYRAMID_RECRUITMENT: Users,
  PAYMENT_ANOMALY: CreditCard,
  REMOTE_ACCESS: Lock,
  OTHER: AlertTriangle,
};

export const RedFlagsList: React.FC<RedFlagsListProps> = ({
  redFlags,
  positiveIndicators = [],
  selectedFlagId,
  onSelectFlag,
}) => {
  const [filter, setFilter] = useState<'ALL' | SeverityLevel>('ALL');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    if (onSelectFlag) onSelectFlag(id);
  };

  const filteredFlags = redFlags.filter((flag) => {
    if (filter === 'ALL') return true;
    return flag.severity === filter;
  });

  const criticalCount = redFlags.filter((f) => f.severity === 'CRITICAL').length;
  const highCount = redFlags.filter((f) => f.severity === 'HIGH').length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <AlertOctagon className="h-5 w-5 text-rose-600" />
            <h3 className="text-base font-bold text-slate-900">
              Stage 1: Red Flag Forensic Breakdown
            </h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
              {redFlags.length} Found
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Linguistic and structural patterns extracted directly from the offer
          </p>
        </div>

        {/* Severity Filters */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <button
            onClick={() => setFilter('ALL')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              filter === 'ALL'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All ({redFlags.length})
          </button>
          {criticalCount > 0 && (
            <button
              onClick={() => setFilter('CRITICAL')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                filter === 'CRITICAL'
                  ? 'bg-rose-600 text-white'
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              Critical ({criticalCount})
            </button>
          )}
          {highCount > 0 && (
            <button
              onClick={() => setFilter('HIGH')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                filter === 'HIGH'
                  ? 'bg-amber-600 text-white'
                  : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
              }`}
            >
              High ({highCount})
            </button>
          )}
        </div>
      </div>

      {/* Red Flags List */}
      {filteredFlags.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500 mb-2" />
          <p className="text-sm font-semibold text-slate-700">No red flags matching this filter.</p>
          <p className="text-xs text-slate-400 mt-1">Select "All" to view all forensic findings.</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredFlags.map((flag, idx) => {
            const Icon = CATEGORY_ICONS[flag.category] || AlertTriangle;
            const isExpanded = expandedIds[flag.id] ?? (idx < 2 || flag.severity === 'CRITICAL');
            const isSelected = selectedFlagId === flag.id;

            const isCritical = flag.severity === 'CRITICAL';
            const isHigh = flag.severity === 'HIGH';

            return (
              <div
                key={flag.id || idx}
                id={`red-flag-card-${flag.id}`}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isSelected
                    ? 'border-indigo-600 ring-2 ring-indigo-600/30 bg-indigo-50/20'
                    : isCritical
                    ? 'border-rose-200 bg-rose-50/20 hover:border-rose-300'
                    : isHigh
                    ? 'border-amber-200 bg-amber-50/20 hover:border-amber-300'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                {/* Header Row */}
                <button
                  type="button"
                  onClick={() => toggleExpand(flag.id)}
                  className="w-full flex items-center justify-between p-4 text-left gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isCritical
                          ? 'bg-rose-100 text-rose-700'
                          : isHigh
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            isCritical
                              ? 'bg-rose-600 text-white'
                              : isHigh
                              ? 'bg-amber-600 text-white'
                              : 'bg-slate-600 text-white'
                          }`}
                        >
                          {flag.severity}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 truncate">
                          {flag.title}
                        </h4>
                      </div>
                      {flag.quote && (
                        <p className="text-xs text-slate-500 truncate mt-0.5 italic">
                          "{flag.quote}"
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                      {isExpanded ? 'Collapse' : 'Details'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-slate-100 p-4 pt-3 space-y-3 bg-white/60">
                    {/* Verbatim Quote */}
                    {flag.quote && (
                      <div className="rounded-lg bg-slate-50 p-3 border-l-3 border-slate-400 flex items-start gap-2.5">
                        <Quote className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-bold uppercase text-slate-500 block mb-0.5">
                            Verbatim Quote from Offer
                          </span>
                          <p className="text-xs font-mono text-slate-800 bg-white/80 p-1.5 rounded border border-slate-200/60">
                            "{flag.quote}"
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Explanation */}
                    <div>
                      <span className="text-[11px] font-bold uppercase text-rose-700 block mb-1">
                        Why this is a predatory scam indicator
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {flag.explanation}
                      </p>
                    </div>

                    {/* Regulatory Benchmark */}
                    {flag.regulatoryBenchmark && (
                      <div className="rounded-lg bg-indigo-50/50 p-3 border border-indigo-100 flex items-start gap-2">
                        <Scale className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-bold uppercase text-indigo-900 block mb-0.5">
                            Official Regulatory Benchmark (SEC / FTC / FINRA)
                          </span>
                          <p className="text-xs text-indigo-950 leading-relaxed">
                            {flag.regulatoryBenchmark}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Positive Legitimacy Indicators (if any detected) */}
      {positiveIndicators.length > 0 && (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
          <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider mb-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Positive Legitimacy Elements Detected
          </div>
          <ul className="space-y-1.5">
            {positiveIndicators.map((ind, i) => (
              <li key={i} className="text-xs text-emerald-800 flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span>{ind}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
