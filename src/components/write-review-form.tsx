'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { getOpenAI, ReviewInputSchema } from '@/lib/openai';
import type { ReviewInput } from '@/types';
import type { AIAnalysis } from '@/types';

interface WriteReviewFormProps {
  productId: string;
  productName: string;
}

export function WriteReviewForm({ productId, productName }: WriteReviewFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(0);
  const [proofType, setProofType] = useState<ReviewInput['proofType']>('none');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    analysis: AIAnalysis;
    credibility: number;
  } | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    const parsed = ReviewInputSchema.safeParse({ productId, content, rating, proofType });
    if (!parsed.success) {
      setError(parsed.error.issues.map(i => i.message).join('. '));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Analysis failed');

      setResult({ analysis: data, credibility: data.credibilityScore });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze review');
    }
    setLoading(false);
  };

  const handleClear = () => {
    setContent('');
    setRating(0);
    setProofType('none');
    setResult(null);
    setError('');
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-sm transition-all"
      >
        Write a Review
      </button>
    );
  }

  return (
    <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">
          Review: {productName}
        </h3>
        <button
          onClick={() => { setIsOpen(false); handleClear(); }}
          className="text-xs text-gray-500 hover:text-white transition-colors"
        >
          Cancel
        </button>
      </div>

      {/* Rating */}
      <div>
        <label className="text-xs text-gray-400 mb-2 block">Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className={cn(
                'text-2xl transition-all hover:scale-110',
                star <= rating ? 'text-yellow-400' : 'text-gray-700'
              )}
            >
              ★
            </button>
          ))}
          {rating > 0 && <span className="text-sm text-gray-400 ml-2 self-center">{rating}/5</span>}
        </div>
      </div>

      {/* Content */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Your Review</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your honest experience with this product..."
          rows={4}
          className="w-full bg-surface/50 border border-gray-800/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500/50 resize-none"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>{content.length}/2000 characters</span>
          {content.length < 10 && <span className="text-yellow-500">Min 10 characters</span>}
        </div>
      </div>

      {/* Proof Type */}
      <div>
        <label className="text-xs text-gray-400 mb-2 block">Proof of Purchase (optional)</label>
        <div className="flex gap-2">
          {(['none', 'purchase', 'photo', 'video'] as const).map(type => (
            <button
              key={type}
              onClick={() => setProofType(type)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs transition-all border',
                proofType === type
                  ? 'bg-brand-500/20 text-brand-300 border-brand-500/30'
                  : 'bg-gray-800/50 text-gray-500 border-gray-800/50 hover:bg-gray-800'
              )}
            >
              {type === 'none' ? 'No Proof' : type === 'purchase' ? 'Receipt' : type === 'photo' ? 'Photo' : 'Video'}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-xs text-red-400">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={handleSubmit}
          disabled={loading || !content || !rating}
          className={cn(
            'flex-1 py-2.5 rounded-lg text-sm font-medium transition-all',
            loading || !content || !rating
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
              : 'bg-brand-600 hover:bg-brand-500 text-white'
          )}
        >
          {loading ? 'Analyzing with AI...' : 'Submit & Analyze'}
        </button>
        <button
          onClick={handleClear}
          className="px-4 py-2.5 rounded-lg text-sm text-gray-400 bg-gray-800 hover:bg-gray-700 transition-all"
        >
          Clear
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="space-y-3 animate-fade-in">
          <div className="bg-gray-800/50 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-medium text-gray-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              AI Analysis Result
            </h4>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Ad Risk', value: result.analysis.adProbability, inverted: false },
                { label: 'Spam Risk', value: result.analysis.spamRisk, inverted: false },
                { label: 'Authenticity', value: result.analysis.authenticityScore, inverted: true },
              ].map(item => (
                <div key={item.label} className="text-center">
                  <div className={cn(
                    'text-lg font-mono font-bold',
                    item.inverted
                      ? item.value >= 0.7 ? 'text-emerald-400' : item.value >= 0.4 ? 'text-yellow-400' : 'text-red-400'
                      : item.value <= 0.2 ? 'text-emerald-400' : item.value <= 0.5 ? 'text-yellow-400' : 'text-red-400'
                  )}>
                    {Math.round(item.value * 100)}%
                  </div>
                  <div className="text-xs text-gray-500">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Flags */}
            <div className="flex gap-2 flex-wrap">
              {[
                { label: 'Ad-like', active: result.analysis.isAdLike },
                { label: 'Emotional', active: result.analysis.isEmotionalExtreme },
                { label: 'Templated', active: result.analysis.isTemplated },
              ].map(flag => (
                <span
                  key={flag.label}
                  className={cn(
                    'text-xs px-2 py-0.5 rounded-full border',
                    flag.active
                      ? 'text-orange-400 bg-orange-400/10 border-orange-400/20'
                      : 'text-gray-600 bg-gray-800/30 border-gray-800/50'
                  )}
                >
                  {flag.active ? '!' : '-'} {flag.label}
                </span>
              ))}
            </div>

            {result.analysis.summary && (
              <p className="text-xs text-gray-400">{result.analysis.summary}</p>
            )}
          </div>

          {/* Credibility Result */}
          <div className={cn(
            'rounded-xl p-4 text-center border',
            result.credibility >= 0.7
              ? 'bg-emerald-500/5 border-emerald-500/20'
              : result.credibility >= 0.4
                ? 'bg-yellow-500/5 border-yellow-500/20'
                : 'bg-red-500/5 border-red-500/20'
          )}>
            <div className={cn(
              'text-2xl font-mono font-bold',
              result.credibility >= 0.7 ? 'text-emerald-400' : result.credibility >= 0.4 ? 'text-yellow-400' : 'text-red-400'
            )}>
              {Math.round(result.credibility * 100)}%
            </div>
            <div className="text-xs text-gray-400 mt-1">Credibility Score</div>
            <div className="text-xs text-gray-500 mt-1">
              {result.credibility >= 0.7 ? 'This review appears authentic' : result.credibility >= 0.4 ? 'This review has some suspicious signals' : 'This review may not be genuine'}
            </div>
          </div>

          {(result.analysis.pros.length > 0 || result.analysis.cons.length > 0) && (
            <div className="grid grid-cols-2 gap-3">
              {result.analysis.pros.length > 0 && (
                <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
                  <span className="text-xs text-emerald-400 font-medium">Extracted Pros</span>
                  <ul className="text-xs text-gray-400 mt-1 space-y-0.5">
                    {result.analysis.pros.map((p, i) => <li key={i}>+ {p}</li>)}
                  </ul>
                </div>
              )}
              {result.analysis.cons.length > 0 && (
                <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-3">
                  <span className="text-xs text-red-400 font-medium">Extracted Cons</span>
                  <ul className="text-xs text-gray-400 mt-1 space-y-0.5">
                    {result.analysis.cons.map((c, i) => <li key={i}>- {c}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
