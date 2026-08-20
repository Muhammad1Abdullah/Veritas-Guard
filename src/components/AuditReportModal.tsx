import React from 'react';
import { X, Printer, Download, ShieldAlert, CheckCircle, Scale, Building2, Quote } from 'lucide-react';
import { ScamAnalysisResult } from '../types';

interface AuditReportModalProps {
  result: ScamAnalysisResult;
  isOpen: boolean;
  onClose: () => void;
}

export const AuditReportModal: React.FC<AuditReportModalProps> = ({ result, isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm print:p-0 print:bg-white animate-fadeIn">
      <div className="relative flex max-h-[95vh] w-full max-w-3xl flex-col rounded-2xl bg-white shadow-2xl overflow-hidden border border-slate-200 print:border-none print:shadow-none print:max-h-none print:w-full">
        {/* Modal Controls (Hidden when printing) */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3 print:hidden">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-indigo-600" />
            <span className="text-sm font-bold text-slate-800">
              Forensic Audit Report Summary
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-800 font-sans print:p-0 print:overflow-visible">
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                VeritasGuard Consumer Protection Lab
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                Financial Solicitation Forensic Audit Report
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Audit Reference ID: {result.id} | Date: {new Date(result.analyzedAt).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-slate-900">{result.riskScore}%</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Composite Risk Score
              </div>
            </div>
          </div>

          {/* Verdict Box */}
          <div className="rounded-xl border border-slate-300 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Forensic Verdict & Typology
              </span>
              <span className="rounded bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white uppercase">
                {result.overallVerdict.replace(/_/g, ' ')}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900">{result.headlineVerdict}</h3>
            <p className="text-xs text-slate-700 mt-1 leading-relaxed">{result.executiveSummary}</p>
          </div>

          {/* Stated Modus Operandi */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
              Scam Classification Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="font-semibold text-slate-600">Typology Pattern:</span>{' '}
                <span className="font-bold text-slate-900">{result.typology.name}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">Confidence Rating:</span>{' '}
                <span className="font-bold text-slate-900">{result.typology.confidenceScore}%</span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold text-slate-600">Modus Operandi:</span>{' '}
                <span className="text-slate-800">{result.typology.typicalModusOperandi}</span>
              </div>
            </div>
          </div>

          {/* Extracted Red Flags */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
              Extracted Indicators & Red Flags ({result.redFlags.length})
            </h4>
            <div className="space-y-2.5">
              {result.redFlags.map((flag, idx) => (
                <div key={idx} className="rounded-lg border border-slate-200 p-3 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900">{flag.title}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-700 uppercase">
                      {flag.severity}
                    </span>
                  </div>
                  {flag.quote && (
                    <div className="text-[11px] font-mono text-slate-700 italic bg-slate-50 p-1 rounded my-1 border border-slate-100">
                      "{flag.quote}"
                    </div>
                  )}
                  <p className="text-slate-600">{flag.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Immediate Action Checklist */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
              Recommended Protection Measures
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {result.actionableNextSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-slate-900">[{step.priority}]</span>
                  <span>
                    <strong>{step.title}:</strong> {step.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer Footer */}
          <div className="border-t border-slate-200 pt-3 text-[10px] text-slate-400 leading-normal">
            <strong>Disclaimer:</strong> This automated forensic report is generated for consumer education and fraud risk mitigation purposes based on patterns matching financial regulatory enforcement actions (SEC, FTC, FINRA, CFPB). For formal legal or criminal proceedings, consult licensed counsel and official law enforcement authorities.
          </div>
        </div>
      </div>
    </div>
  );
};
