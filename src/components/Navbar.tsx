import React from 'react';
import { ShieldAlert, BookOpen, Printer, RefreshCw, FileText, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  onOpenEducation: () => void;
  onPrintReport?: () => void;
  onReset: () => void;
  hasResult: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenEducation,
  onPrintReport,
  onReset,
  hasResult,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-rose-600 text-white shadow-md shadow-indigo-500/20">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-slate-900">
                Veritas<span className="text-indigo-600">Guard</span>
              </span>
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200/60">
                AI Fraud Forensic
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Loan & Investment Scheme Legitimacy Verification
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="nav-education-btn"
            onClick={onOpenEducation}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors shadow-sm"
          >
            <BookOpen className="h-4 w-4 text-indigo-500" />
            <span>Scam Knowledge Hub</span>
          </button>

          {hasResult && onPrintReport && (
            <button
              id="nav-print-report-btn"
              onClick={onPrintReport}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm"
              title="Export printable audit report"
            >
              <Printer className="h-4 w-4 text-slate-600" />
              <span className="hidden sm:inline">Export Report</span>
            </button>
          )}

          {hasResult && (
            <button
              id="nav-reset-btn"
              onClick={onReset}
              className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 transition-colors shadow-sm"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>New Check</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
