import React from 'react';
import { Scale, AlertTriangle, CheckCircle2, TrendingDown, ArrowRight } from 'lucide-react';
import { RealityCheckComparison } from '../types';

interface FinancialRealityCheckProps {
  comparisons: RealityCheckComparison[];
}

export const FinancialRealityCheck: React.FC<FinancialRealityCheckProps> = ({ comparisons }) => {
  if (!comparisons || comparisons.length === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-900">
              Stage 3: Financial Reality Check & Market Benchmarks
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Mathematical and regulatory comparison of claims versus authentic financial markets
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-3 rounded-l-lg">Dimension / Metric</th>
              <th className="py-3 px-3">Claimed in Solicitation</th>
              <th className="py-3 px-3">Authentic Industry Standard</th>
              <th className="py-3 px-3 rounded-r-lg">Forensic Assessment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {comparisons.map((item, idx) => (
              <tr
                key={idx}
                className={`hover:bg-slate-50/50 transition-colors ${
                  item.isAnomalous ? 'bg-rose-50/20' : 'bg-white'
                }`}
              >
                {/* Metric */}
                <td className="py-3.5 px-3 font-semibold text-slate-800 align-top">
                  {item.metric}
                </td>

                {/* Claimed */}
                <td className="py-3.5 px-3 font-mono text-slate-900 align-top max-w-[200px]">
                  <span
                    className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
                      item.isAnomalous
                        ? 'bg-rose-100 text-rose-900'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {item.offeredClaim}
                  </span>
                </td>

                {/* Industry Standard */}
                <td className="py-3.5 px-3 text-slate-600 align-top max-w-[240px]">
                  <div className="flex items-start gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>{item.industryStandard}</span>
                  </div>
                </td>

                {/* Forensic Assessment */}
                <td className="py-3.5 px-3 align-top max-w-[260px]">
                  <div
                    className={`flex items-start gap-1.5 text-xs leading-relaxed ${
                      item.isAnomalous ? 'text-rose-700 font-medium' : 'text-slate-600'
                    }`}
                  >
                    {item.isAnomalous ? (
                      <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    )}
                    <span>{item.hazardNotes}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Market benchmark rule summary banner */}
      <div className="mt-5 rounded-xl bg-slate-900 text-white p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
            Golden Rule of Financial Solicitations
          </span>
          <p className="text-xs text-slate-300 mt-0.5">
            Risk-free returns higher than US Treasury yield (~4-5% annually) do not exist. Any promoter promising guaranteed daily/weekly compounding is running a Ponzi scheme.
          </p>
        </div>
      </div>
    </div>
  );
};
