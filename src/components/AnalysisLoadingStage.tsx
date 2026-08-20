import React, { useEffect, useState } from 'react';
import { Shield, Search, Database, Scale, CheckCircle, Loader2 } from 'lucide-react';

interface Stage {
  id: number;
  title: string;
  subtitle: string;
  icon: any;
}

const STAGES: Stage[] = [
  {
    id: 1,
    title: 'Stage 1: Red Flag Linguistic Extraction',
    subtitle: 'Scanning for guaranteed profits, artificial urgency, upfront fee demands, & anonymous contacts...',
    icon: Search,
  },
  {
    id: 2,
    title: 'Stage 2: Fraud Typology & Modus Operandi',
    subtitle: 'Matching against Ponzi, Advance-Fee, Recovery, and Imposter Broker patterns...',
    icon: Database,
  },
  {
    id: 3,
    title: 'Stage 3: Financial Reality & Regulatory Benchmark',
    subtitle: 'Cross-referencing stated APR/yields against SEC, FINRA, FTC, and market indexes...',
    icon: Scale,
  },
  {
    id: 4,
    title: 'Stage 4: Risk Scoring & Defense Protocol Synthesis',
    subtitle: 'Computing composite risk index, quote annotations, and counter-investigation questions...',
    icon: Shield,
  },
];

export const AnalysisLoadingStage: React.FC = () => {
  const [currentStage, setCurrentStage] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStage((prev) => (prev < 4 ? prev + 1 : prev));
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="my-8 rounded-2xl border border-indigo-100 bg-white p-6 sm:p-8 shadow-xl shadow-indigo-100/40">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Multi-Stage AI Verification Pipeline in Progress
            </h3>
            <p className="text-xs text-slate-500">
              Forensic financial analysis executing across 4 verification layers
            </p>
          </div>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          Stage {currentStage} of 4
        </span>
      </div>

      <div className="space-y-4">
        {STAGES.map((stage) => {
          const Icon = stage.icon;
          const isDone = currentStage > stage.id;
          const isCurrent = currentStage === stage.id;
          const isPending = currentStage < stage.id;

          return (
            <div
              key={stage.id}
              className={`flex items-start gap-4 rounded-xl border p-4 transition-all duration-300 ${
                isCurrent
                  ? 'border-indigo-500 bg-indigo-50/50 shadow-sm ring-1 ring-indigo-500/20'
                  : isDone
                  ? 'border-emerald-200 bg-emerald-50/30'
                  : 'border-slate-100 bg-slate-50/50 opacity-50'
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  isDone
                    ? 'bg-emerald-500 text-white'
                    : isCurrent
                    ? 'bg-indigo-600 text-white animate-pulse'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                {isDone ? <CheckCircle className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDone
                        ? 'text-emerald-700'
                        : isCurrent
                        ? 'text-indigo-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage.title}
                  </span>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-ping" />
                      Analyzing
                    </span>
                  )}
                  {isDone && (
                    <span className="text-[11px] font-semibold text-emerald-600">Complete</span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-600">{stage.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
