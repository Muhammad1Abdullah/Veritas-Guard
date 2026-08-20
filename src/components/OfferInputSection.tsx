import React from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  PhoneCall,
  Mail,
  Instagram,
  Globe,
  Radio,
  FileSearch,
  Trash2,
  HelpCircle,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import { OfferChannel, OfferCategory, PresetOffer } from '../types';
import { SAMPLE_PRESETS } from '../data/presets';

interface OfferInputSectionProps {
  inputText: string;
  setInputText: (text: string) => void;
  channel: OfferChannel;
  setChannel: (channel: OfferChannel) => void;
  offerType: OfferCategory;
  setOfferType: (type: OfferCategory) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  onSelectPreset: (preset: PresetOffer) => void;
}

const CHANNELS: { id: OfferChannel; label: string; icon: any }[] = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
  { id: 'telegram', label: 'Telegram', icon: Send },
  { id: 'sms', label: 'SMS / Text', icon: Radio },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'instagram_tiktok', label: 'Social / DM', icon: Instagram },
  { id: 'cold_call', label: 'Phone Call / Verbal', icon: PhoneCall },
  { id: 'website', label: 'Website / Ad', icon: Globe },
  { id: 'other', label: 'Other', icon: HelpCircle },
];

const CATEGORIES: { id: OfferCategory; label: string }[] = [
  { id: 'personal_business_loan', label: 'Personal / Business Loan' },
  { id: 'crypto_forex_trading', label: 'Crypto / Forex Trading' },
  { id: 'high_yield_investment', label: 'High-Yield Investment / HYIP' },
  { id: 'mlm_pyramid_referral', label: 'MLM / Matrix / Referral Club' },
  { id: 'recovery_refund', label: 'Fund Recovery / Refund' },
  { id: 'task_ecommerce_job', label: 'Task / Online E-commerce Job' },
  { id: 'general_financial', label: 'General / Unspecified' },
];

export const OfferInputSection: React.FC<OfferInputSectionProps> = ({
  inputText,
  setInputText,
  channel,
  setChannel,
  offerType,
  setOfferType,
  onAnalyze,
  isLoading,
  onSelectPreset,
}) => {
  const charCount = inputText.length;
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const isTooShort = charCount < 15;

  return (
    <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7 shadow-xl shadow-slate-200/50">
      {/* Quick sample preset picker */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            Quick Test With Real-World Scenarios
          </span>
          <span className="text-xs text-slate-400">Click any preset to populate</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              id={`preset-btn-${preset.id}`}
              onClick={() => onSelectPreset(preset)}
              type="button"
              className="group inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-900 transition-all text-left"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  preset.tag.includes('Legitimate')
                    ? 'bg-emerald-500'
                    : preset.tag.includes('Advance')
                    ? 'bg-rose-500'
                    : 'bg-amber-500'
                }`}
              />
              <span className="font-medium">{preset.title}</span>
              <span className="rounded bg-slate-200/80 px-1 py-0.2 text-[10px] text-slate-600 group-hover:bg-indigo-100 group-hover:text-indigo-700">
                {preset.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Source Channel */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
            1. Where did you receive this offer?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {CHANNELS.map((ch) => {
              const Icon = ch.icon;
              const isSelected = channel === ch.id;
              return (
                <button
                  key={ch.id}
                  id={`channel-${ch.id}`}
                  type="button"
                  onClick={() => setChannel(ch.id)}
                  className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/90 text-indigo-700 font-semibold shadow-xs ring-1 ring-indigo-600/30'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span className="truncate">{ch.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Offer Category */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
            2. Primary Category (Optional)
          </label>
          <select
            id="category-select"
            value={offerType}
            onChange={(e) => setOfferType(e.target.value as OfferCategory)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[11px] text-slate-400">
            Select the closest type or let our multi-stage AI auto-classify it.
          </p>
        </div>
      </div>

      {/* Main Textarea */}
      <div className="relative">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-700">
            3. Paste Offer Text, Message, or Transcript
          </label>
          <div className="flex items-center gap-2">
            {inputText && (
              <button
                id="clear-input-btn"
                type="button"
                onClick={() => setInputText('')}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-600 transition-colors"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            )}
            <span className="text-[11px] font-mono text-slate-400">
              {wordCount} words | {charCount} chars
            </span>
          </div>
        </div>

        <textarea
          id="offer-input-textarea"
          rows={7}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Paste full SMS, WhatsApp message, email, social media ad, or describe verbal phone call...

Example: "Congratulations! You have been pre-approved for a $50,000 personal loan at 2.5% fixed APR. No credit check needed. To disburse funds, pay a $395 insurance fee via Apple Gift Card or CashApp..."`}
          className="w-full rounded-xl border border-slate-300 bg-slate-50/40 p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-3 focus:ring-indigo-600/15 leading-relaxed font-sans transition-all"
        />

        {isTooShort && inputText.length > 0 && (
          <p className="mt-1 flex items-center gap-1 text-xs text-amber-600">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            Please provide at least 15 characters for a reliable multi-stage forensic audit.
          </p>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <FileSearch className="h-4 w-4 text-indigo-500 shrink-0" />
          <span>
            Scans for <strong className="font-semibold text-slate-700">7+ major fraud vectors</strong>, regulatory APR limits, & Ponzi math.
          </span>
        </div>

        <button
          id="run-analysis-btn"
          type="button"
          onClick={onAnalyze}
          disabled={isLoading || isTooShort}
          className={`flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all ${
            isLoading || isTooShort
              ? 'cursor-not-allowed bg-slate-300 shadow-none'
              : 'bg-gradient-to-r from-indigo-600 via-indigo-700 to-rose-600 shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>{isLoading ? 'Running Forensic Pipeline...' : 'Run Legitimacy Verification'}</span>
        </button>
      </div>
    </div>
  );
};
