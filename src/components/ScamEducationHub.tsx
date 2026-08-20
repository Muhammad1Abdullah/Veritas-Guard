import React, { useState } from 'react';
import {
  X,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  Coins,
  CreditCard,
  Users,
  Search,
  ExternalLink,
  HelpCircle,
  TrendingUp,
  Lock,
} from 'lucide-react';

interface ScamEducationHubProps {
  isOpen: boolean;
  onClose: () => void;
}

const SCAM_TOPICS = [
  {
    id: 'advance-fee',
    title: '1. Advance-Fee Loan Fraud',
    icon: CreditCard,
    badge: 'High Frequency',
    summary: 'Offers guaranteed loans without credit checks, then demands upfront insurance or processing fees before disappearing.',
    mechanics: [
      'Victim is guaranteed pre-approval for $10,000–$100,000 regardless of credit history.',
      'Perpetrator claims funds are ready but held up by mandatory "insurance fee", "tax clearance", or "transfer fee".',
      'Demands payment via Apple Gift Cards, CashApp, Zelle, or Crypto.',
      'Once paid, scammer invents another fee (e.g. "anti-money laundering clearance") until victim stops paying.',
    ],
    goldenRule: 'Legitimate lenders NEVER charge upfront out-of-pocket fees. All real loan fees are deducted directly from loan proceeds.',
  },
  {
    id: 'hyip-ponzi',
    title: '2. High-Yield Investment Programs (HYIP / Ponzi)',
    icon: Coins,
    badge: 'Severe Loss Risk',
    summary: 'Promises 1% to 10% daily automated returns through "AI algorithms", "arbitrage", or "forex bots" with zero market risk.',
    mechanics: [
      'Promoters display fake dashboards showing balance skyrocketing.',
      'Early investors can withdraw tiny amounts to build false trust.',
      'Investors are incentivized to recruit family/friends for 10-20% referral bonuses.',
      'When deposits slow down, withdrawals are frozen and promoters disappear.',
    ],
    goldenRule: 'Guaranteed returns higher than risk-free Treasury yields (~4-5% annually) do not exist. Daily compounding is mathematically fraudulent.',
  },
  {
    id: 'pig-butchering',
    title: '3. "Pig Butchering" (Sha Zhu Pan) & Fake Trading Apps',
    icon: TrendingUp,
    badge: 'Sophisticated Syndicate',
    summary: 'Scammers establish long-term friendships/romance on WhatsApp or social media before directing victims to manipulated trading platforms.',
    mechanics: [
      'Starts with a "wrong number" text or dating app match who builds personal rapport.',
      'Casually shows screenshots of immense crypto or gold trading profits.',
      'Guides victim to install an unverified APK or web-app terminal (manipulated backend).',
      'When victim attempts withdrawal, platform demands 30% "capital gains tax" or "VIP unlock fee".',
    ],
    goldenRule: 'Never trade or deposit funds on platforms introduced by online acquaintances. Only use established, SEC/FINRA/FCA registered brokerages.',
  },
  {
    id: 'pyramid-mlm',
    title: '4. Pyramid Schemes & "E-Commerce Matrix" Clubs',
    icon: Users,
    badge: 'Recruitment Trap',
    summary: 'Masks an unsustainable recruitment hierarchy behind vague "digital licenses", "automated dropshipping", or "lifestyle mentoring".',
    mechanics: [
      'Focus is 90% on recruiting new "team leaders" and only 10% on actual consumer goods.',
      'Participants must pay substantial monthly membership fees or buy "master starter packs".',
      'Over 99% of participants lose money as mathematically the bottom tiers collapse.',
    ],
    goldenRule: 'If the primary way to earn money is by recruiting other people to recruit people, it is an illegal pyramid scheme.',
  },
  {
    id: 'recovery-scam',
    title: '5. Asset Recovery & "Cyber Forensic" Scams',
    icon: Lock,
    badge: 'Re-Victimization',
    summary: 'Imposters claiming to be "Interpol agents", "blockchain forensic recovery experts", or "ethical hackers" offer to recover previously lost scam funds.',
    mechanics: [
      'Scammers purchase victim lists on the dark web from previous scams.',
      'They claim your stolen funds have been located in an offshore wallet.',
      'Demand a "blockchain gas fee", "court release fee", or "tax fee" upfront.',
    ],
    goldenRule: 'Blockchain transactions cannot be reversed by private "recovery agents". Real law enforcement never asks for payment to recover stolen assets.',
  },
];

const VERIFICATION_TOOLS = [
  {
    name: 'FINRA BrokerCheck',
    url: 'https://brokercheck.finra.org/',
    description: 'Verify if a stockbroker, investment advisor, or firm is legally licensed to sell securities.',
  },
  {
    name: 'SEC EDGAR Database',
    url: 'https://www.sec.gov/edgar/searchedgar/companysearch',
    description: 'Search official corporate registration filings and public company disclosures.',
  },
  {
    name: 'NMLS Consumer Access',
    url: 'https://www.nmlsconsumeraccess.org/',
    description: 'Verify mortgage and non-bank financial loan company licenses across all US states.',
  },
  {
    name: 'FTC Report Fraud Portal',
    url: 'https://reportfraud.ftc.gov/',
    description: 'Official US federal portal to report scams, deceptive lending, and consumer fraud.',
  },
  {
    name: 'UK FCA Financial Services Register',
    url: 'https://register.fca.org.uk/',
    description: 'Check authorized UK and international banking/investment firms and scam warning lists.',
  },
];

export const ScamEducationHub: React.FC<ScamEducationHubProps> = ({ isOpen, onClose }) => {
  const [activeTopic, setActiveTopic] = useState(SCAM_TOPICS[0].id);

  if (!isOpen) return null;

  const current = SCAM_TOPICS.find((t) => t.id === activeTopic) || SCAM_TOPICS[0];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl bg-white shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Financial Scam Forensic Knowledge Hub
              </h2>
              <p className="text-xs text-slate-500">
                Master guide to identifying deceptive schemes, loan traps, and fraud vectors
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 overflow-hidden flex-1">
          {/* Left Navigation Topics */}
          <div className="md:col-span-4 border-r border-slate-200 bg-slate-50/50 p-4 space-y-1.5 overflow-y-auto max-h-[70vh]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block px-2 mb-2">
              Scam Archetypes
            </span>
            {SCAM_TOPICS.map((topic) => {
              const TopicIcon = topic.icon;
              const isSelected = topic.id === activeTopic;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                      : 'text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  <TopicIcon className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                  <span className="truncate">{topic.title}</span>
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-slate-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block px-2 mb-2">
                Official Registries
              </span>
              <div className="space-y-1">
                {VERIFICATION_TOOLS.slice(0, 3).map((tool, i) => (
                  <a
                    key={i}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs text-slate-600 hover:bg-slate-200/70 hover:text-indigo-600 transition-colors"
                  >
                    <span className="truncate">{tool.name}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Topic Detail */}
          <div className="md:col-span-8 p-6 overflow-y-auto max-h-[70vh] space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{current.title}</h3>
                  <span className="rounded bg-rose-100 px-2 py-0.5 text-[10px] font-bold uppercase text-rose-800">
                    {current.badge}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{current.summary}</p>

            {/* How the scheme operates */}
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2.5">
                Standard Modus Operandi (How It Traps Victims)
              </h4>
              <ul className="space-y-2">
                {current.mechanics.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Golden Rule Defense */}
            <div className="rounded-xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-4 border border-indigo-950 shadow-md">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
                <ShieldCheck className="h-4 w-4" />
                Forensic Defense Golden Rule
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                {current.goldenRule}
              </p>
            </div>

            {/* Verification Resources Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Official Verification Tools for this Category
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {VERIFICATION_TOOLS.map((v, idx) => (
                  <a
                    key={idx}
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col justify-between rounded-lg border border-slate-200 p-2.5 hover:border-indigo-400 hover:bg-slate-50 transition-all text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>{v.name}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </div>
                    <span className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                      {v.description}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-6 py-3">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
          >
            Close Knowledge Hub
          </button>
        </div>
      </div>
    </div>
  );
};
