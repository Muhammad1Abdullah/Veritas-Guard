import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckSquare,
  Square,
  HelpCircle,
  ExternalLink,
  PhoneCall,
  AlertOctagon,
  Copy,
  Check,
  Send,
  Building2,
  FileCheck,
} from 'lucide-react';
import { ActionableStep, ReportingAuthority } from '../types';

interface SafetyActionPlanProps {
  steps: ActionableStep[];
  counterQuestions: string[];
  authorities: ReportingAuthority[];
}

export const SafetyActionPlan: React.FC<SafetyActionPlanProps> = ({
  steps,
  counterQuestions,
  authorities,
}) => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [copiedQuestion, setCopiedQuestion] = useState<string | null>(null);

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedQuestion(text);
    setTimeout(() => setCopiedQuestion(null), 2000);
  };

  const immediateSteps = steps.filter((s) => s.priority === 'IMMEDIATE');
  const recommendedSteps = steps.filter((s) => s.priority !== 'IMMEDIATE');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-7">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-indigo-600" />
          <h3 className="text-base font-bold text-slate-900">
            Stage 4: Consumer Protection & Action Protocol
          </h3>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          Critical steps to protect your identity, bank accounts, and personal security
        </p>
      </div>

      {/* Action Checklist */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center justify-between">
          <span>Priority Action Checklist</span>
          <span className="text-[11px] font-normal text-slate-400">
            Check off steps as you complete them
          </span>
        </h4>

        <div className="space-y-2.5">
          {steps.map((step) => {
            const isDone = completedSteps[step.id];
            const isImmediate = step.priority === 'IMMEDIATE';

            return (
              <div
                key={step.id}
                onClick={() => toggleStep(step.id)}
                className={`flex items-start gap-3.5 rounded-xl border p-4 cursor-pointer transition-all ${
                  isDone
                    ? 'border-emerald-200 bg-emerald-50/40 opacity-75'
                    : isImmediate
                    ? 'border-rose-200 bg-rose-50/30 hover:border-rose-300'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  className="mt-0.5 text-slate-600 hover:text-indigo-600 transition-colors"
                >
                  {isDone ? (
                    <CheckSquare className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-400" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-1.5 py-0.2 text-[10px] font-bold uppercase ${
                        isImmediate
                          ? 'bg-rose-600 text-white'
                          : 'bg-indigo-600 text-white'
                      }`}
                    >
                      {step.priority}
                    </span>
                    <h5
                      className={`text-xs sm:text-sm font-bold ${
                        isDone ? 'line-through text-slate-500' : 'text-slate-900'
                      }`}
                    >
                      {step.title}
                    </h5>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>

                  {step.authorityLink && (
                    <a
                      href={step.authorityLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                    >
                      <span>Open Official Portal</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Counter-Questions to Ask Promoter */}
      {counterQuestions && counterQuestions.length > 0 && (
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-indigo-600" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-950">
                Tactical Questions to Expose the Promoter
              </h4>
            </div>
            <span className="text-[11px] text-indigo-600 font-medium hidden sm:inline">
              Copy & paste into chat with promoter
            </span>
          </div>

          <p className="text-xs text-slate-600 mb-3">
            If you are still in communication, send these specific regulatory compliance questions. Legitimate lenders/brokers will readily answer with license numbers; fraudsters will become evasive, aggressive, or ghost you.
          </p>

          <div className="space-y-2">
            {counterQuestions.map((q, idx) => {
              const isCopied = copiedQuestion === q;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-lg border border-indigo-200/80 bg-white p-2.5 text-xs text-slate-800 shadow-xs"
                >
                  <span className="font-medium">"{q}"</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(q)}
                    className="flex items-center gap-1 shrink-0 rounded bg-indigo-50 px-2 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Official Reporting Channels */}
      {authorities && authorities.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
            <Building2 className="h-4 w-4 text-slate-500" />
            Official Regulatory Reporting Directories
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {authorities.map((auth, idx) => (
              <a
                key={idx}
                href={auth.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 hover:border-indigo-400 hover:bg-white hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {auth.authority}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-600" />
                  </div>
                  <span className="inline-block text-[10px] font-semibold uppercase text-slate-400 mb-1.5">
                    {auth.jurisdiction}
                  </span>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {auth.purpose}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] font-medium text-indigo-600 flex items-center gap-1">
                  <span>File Complaint / Verify</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
