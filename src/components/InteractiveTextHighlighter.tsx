import React, { useState } from 'react';
import { AlertCircle, Eye, Highlighter, HelpCircle, CheckCircle2 } from 'lucide-react';
import { RedFlagItem } from '../types';

interface InteractiveTextHighlighterProps {
  rawText: string;
  redFlags: RedFlagItem[];
  onSelectRedFlag?: (flagId: string) => void;
  selectedFlagId?: string | null;
}

export const InteractiveTextHighlighter: React.FC<InteractiveTextHighlighterProps> = ({
  rawText,
  redFlags,
  onSelectRedFlag,
  selectedFlagId,
}) => {
  const [activeHoveredFlag, setActiveHoveredFlag] = useState<RedFlagItem | null>(null);

  // If no red flags found (e.g. legitimate offer)
  if (!redFlags || redFlags.length === 0) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          No Deceptive Linguistic Patterns Flagged
        </div>
        <p className="text-xs text-emerald-700 leading-relaxed font-mono whitespace-pre-wrap">
          {rawText}
        </p>
      </div>
    );
  }

  // Create highlighted text segments
  const renderHighlightedContent = () => {
    // Sort flags by quote length descending to avoid partial collision
    const validFlags = redFlags.filter((f) => f.quote && f.quote.trim().length > 3);

    if (validFlags.length === 0) {
      return <span className="font-mono text-xs text-slate-700">{rawText}</span>;
    }

    // Build regex pattern of quotes
    const escapedQuotes = validFlags
      .map((f) => f.quote.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .filter((q) => q.length > 0);

    if (escapedQuotes.length === 0) {
      return <span className="font-mono text-xs text-slate-700">{rawText}</span>;
    }

    try {
      const regex = new RegExp(`(${escapedQuotes.join('|')})`, 'gi');
      const parts = rawText.split(regex);

      return parts.map((part, idx) => {
        const matchingFlag = validFlags.find(
          (f) => f.quote.toLowerCase().trim() === part.toLowerCase().trim()
        );

        if (matchingFlag) {
          const isCritical = matchingFlag.severity === 'CRITICAL';
          const isHigh = matchingFlag.severity === 'HIGH';
          const isSelected = selectedFlagId === matchingFlag.id;

          let highlightClasses = isCritical
            ? 'bg-rose-100 text-rose-900 border-b-2 border-rose-500 font-semibold hover:bg-rose-200 cursor-pointer'
            : isHigh
            ? 'bg-amber-100 text-amber-900 border-b-2 border-amber-500 font-semibold hover:bg-amber-200 cursor-pointer'
            : 'bg-yellow-100 text-yellow-900 border-b-2 border-yellow-500 hover:bg-yellow-200 cursor-pointer';

          if (isSelected) {
            highlightClasses += ' ring-2 ring-indigo-600 ring-offset-1';
          }

          return (
            <mark
              key={idx}
              onClick={() => onSelectRedFlag && onSelectRedFlag(matchingFlag.id)}
              onMouseEnter={() => setActiveHoveredFlag(matchingFlag)}
              onMouseLeave={() => setActiveHoveredFlag(null)}
              className={`rounded-sm px-1 py-0.5 transition-all text-xs sm:text-sm font-sans ${highlightClasses}`}
              title={`${matchingFlag.title} (${matchingFlag.severity} SEVERITY)`}
            >
              {part}
            </mark>
          );
        }

        return (
          <span key={idx} className="text-slate-700 font-sans text-xs sm:text-sm">
            {part}
          </span>
        );
      });
    } catch {
      return <span className="font-mono text-xs text-slate-700">{rawText}</span>;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-indigo-600" />
          <h3 className="text-sm font-bold text-slate-800">
            Interactive Forensic Text Annotation
          </h3>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-rose-400 inline-block" /> Critical Flag
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded bg-amber-400 inline-block" /> High Alert
          </span>
          <span className="text-slate-400 hidden sm:inline">| Hover or click highlights to inspect</span>
        </div>
      </div>

      {/* Highlighted text container */}
      <div className="max-h-72 overflow-y-auto rounded-xl bg-slate-50/70 p-4 border border-slate-200/70 whitespace-pre-wrap leading-relaxed">
        {renderHighlightedContent()}
      </div>

      {/* Active Hover / Inspection Info Box */}
      {activeHoveredFlag && (
        <div className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5 animate-fadeIn">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                  activeHoveredFlag.severity === 'CRITICAL'
                    ? 'bg-rose-600 text-white'
                    : 'bg-amber-600 text-white'
                }`}
              >
                {activeHoveredFlag.severity}
              </span>
              <span className="text-xs font-bold text-slate-900">{activeHoveredFlag.title}</span>
            </div>
            <span className="text-[11px] text-indigo-700 font-medium font-mono">
              Quote: "{activeHoveredFlag.quote}"
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-700">{activeHoveredFlag.explanation}</p>
        </div>
      )}
    </div>
  );
};
