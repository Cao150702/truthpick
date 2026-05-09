'use client';

import { cn, formatScore, getRiskLabel } from '@/lib/utils';
import type { AIAnalysis } from '@/types';

interface TrustBadgeProps {
  score: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TrustBadge({ score, label, size = 'md' }: TrustBadgeProps) {
  const sizeClasses = {
    sm: 'w-12 h-12 text-xs',
    md: 'w-16 h-16 text-sm',
    lg: 'w-24 h-24 text-lg',
  };

  const color =
    score >= 0.8 ? 'from-emerald-500 to-green-600' :
    score >= 0.6 ? 'from-green-500 to-teal-600' :
    score >= 0.4 ? 'from-yellow-500 to-amber-600' :
    score >= 0.2 ? 'from-orange-500 to-red-500' :
    'from-red-500 to-red-700';

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={cn(
        'rounded-full bg-gradient-to-br flex items-center justify-center font-mono font-bold text-white shadow-lg',
        color,
        sizeClasses[size]
      )}>
        {formatScore(score)}
      </div>
      {label && <span className="text-xs text-gray-400">{label}</span>}
    </div>
  );
}

interface RiskBarProps {
  label: string;
  value: number;
  inverted?: boolean;
}

export function RiskBar({ label, value, inverted = false }: RiskBarProps) {
  const displayValue = inverted ? 1 - value : value;
  const color =
    displayValue <= 0.2 ? 'bg-emerald-400' :
    displayValue <= 0.4 ? 'bg-green-400' :
    displayValue <= 0.6 ? 'bg-yellow-400' :
    displayValue <= 0.8 ? 'bg-orange-400' :
    'bg-red-400';

  const riskLabel = getRiskLabel(displayValue);

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-gray-400">{label}</span>
        <span className={cn('font-mono', getRiskBarColor(displayValue))}>
          {formatScore(displayValue)} · {riskLabel}
        </span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700', color)}
          style={{ width: `${displayValue * 100}%` }}
        />
      </div>
    </div>
  );
}

function getRiskBarColor(value: number): string {
  if (value <= 0.2) return 'text-emerald-400';
  if (value <= 0.4) return 'text-green-400';
  if (value <= 0.6) return 'text-yellow-400';
  if (value <= 0.8) return 'text-orange-400';
  return 'text-red-400';
}

interface AIAnalysisPanelProps {
  analysis: AIAnalysis;
}

export function AIAnalysisPanel({ analysis }: AIAnalysisPanelProps) {
  const flags: { label: string; active: boolean; color: string }[] = [
    { label: 'Ad-like', active: analysis.isAdLike, color: 'text-orange-400 bg-orange-400/10 border-orange-400/20' },
    { label: 'Emotional', active: analysis.isEmotionalExtreme, color: 'text-red-400 bg-red-400/10 border-red-400/20' },
    { label: 'Templated', active: analysis.isTemplated, color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
  ];

  return (
    <div className="space-y-4 p-4 bg-surface-100/50 rounded-xl border border-gray-800/50">
      <h4 className="text-sm font-medium text-gray-300 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
        AI Analysis
      </h4>

      <div className="grid grid-cols-3 gap-3">
        <RiskBar label="Ad Risk" value={analysis.adProbability} />
        <RiskBar label="Spam Risk" value={analysis.spamRisk} />
        <RiskBar label="Authenticity" value={analysis.authenticityScore} inverted />
      </div>

      <div className="flex gap-2 flex-wrap">
        {flags.map(flag => (
          <span
            key={flag.label}
            className={cn(
              'text-xs px-2 py-1 rounded-full border',
              flag.active ? flag.color : 'text-gray-600 bg-gray-800/30 border-gray-800/50'
            )}
          >
            {flag.active ? '!' : '-'} {flag.label}
          </span>
        ))}
      </div>

      {analysis.summary && (
        <p className="text-xs text-gray-400 leading-relaxed">{analysis.summary}</p>
      )}

      {(analysis.pros.length > 0 || analysis.cons.length > 0) && (
        <div className="grid grid-cols-2 gap-3 text-xs">
          {analysis.pros.length > 0 && (
            <div className="space-y-1">
              <span className="text-emerald-400 font-medium">Pros</span>
              <ul className="text-gray-400 space-y-0.5">
                {analysis.pros.map((p, i) => <li key={i}>+ {p}</li>)}
              </ul>
            </div>
          )}
          {analysis.cons.length > 0 && (
            <div className="space-y-1">
              <span className="text-red-400 font-medium">Cons</span>
              <ul className="text-gray-400 space-y-0.5">
                {analysis.cons.map((c, i) => <li key={i}>- {c}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface ReputationBadgeProps {
  level: string;
  score: number;
}

export function ReputationBadge({ level, score }: ReputationBadgeProps) {
  const config: Record<string, { color: string; bg: string }> = {
    newbie: { color: 'text-slate-300', bg: 'bg-slate-300/10 border-slate-300/30' },
    standard: { color: 'text-gray-300', bg: 'bg-gray-300/10 border-gray-300/30' },
    trusted: { color: 'text-emerald-300', bg: 'bg-emerald-300/10 border-emerald-300/30' },
    expert: { color: 'text-cyan-300', bg: 'bg-cyan-300/10 border-cyan-300/30' },
  };

  const c = config[level] ?? config.newbie;

  return (
    <span className={cn('text-xs px-2 py-0.5 rounded-full border font-medium', c.color, c.bg)}>
      {level.toUpperCase()} · {score}
    </span>
  );
}
