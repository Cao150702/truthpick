'use client';

import { useState } from 'react';
import { cn, formatAddress, formatScore, timeAgo } from '@/lib/utils';
import { TrustBadge, AIAnalysisPanel, ReputationBadge } from './trust-components';
import { MOCK_PRODUCTS, MOCK_REVIEWS, MOCK_TRUST_BREAKDOWN, MOCK_TRENDING_REVIEWS, MOCK_TRUST_RECOMMENDATIONS, MOCK_TOP_USERS } from '@/lib/mock-data';
import type { Product, Review } from '@/types';
import Link from 'next/link';

// --- Navigation ---

export function Navbar() {
  const [connected, setConnected] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="font-semibold text-white">TruthPick</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/products/1" className="hover:text-white transition-colors">Products</Link>
            <Link href="/users/u1" className="hover:text-white transition-colors">Community</Link>
          </div>
        </div>
        <button
          onClick={() => setConnected(!connected)}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-all',
            connected
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-brand-600 text-white hover:bg-brand-500'
          )}
        >
          {connected ? formatAddress('0x1a2B3c4D5e6F7890') : 'Connect Wallet'}
        </button>
      </div>
    </nav>
  );
}

// --- Product Card ---

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="group bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5 hover:border-brand-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-medium text-white group-hover:text-brand-300 transition-colors">{product.name}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{product.brand} · {product.category}</p>
          </div>
          <TrustBadge score={product.trustScore} size="sm" />
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="text-yellow-400">★</span> {product.avgRating}
            </span>
            <span>{product.reviewCount} reviews</span>
          </div>
          <div className="flex gap-1">
            {product.tags.slice(0, 2).map(tag => (
              <span key={tag} className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-500">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

// --- Review Card ---

export function ReviewCard({ review, showAnalysis = false }: { review: Review; showAnalysis?: boolean }) {
  const analysis = {
    adProbability: review.adProbability,
    authenticityScore: review.authenticityScore,
    spamRisk: review.spamRisk,
    isAdLike: review.adProbability > 0.5,
    isEmotionalExtreme: review.aiRiskScore > 0.6,
    isTemplated: false,
    summary: '',
    pros: [],
    cons: [],
  };

  return (
    <div className={cn(
      'rounded-2xl border p-5 transition-all',
      review.credibilityScore < 0.3
        ? 'bg-red-500/5 border-red-500/20'
        : review.credibilityScore > 0.7
          ? 'bg-emerald-500/5 border-emerald-500/10'
          : 'bg-surface-100/30 border-gray-800/50'
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-xs text-white font-bold">
            {review.userName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-white">{review.userName}</span>
              <ReputationBadge level={review.userReputation >= 85 ? 'diamond' : review.userReputation >= 60 ? 'gold' : review.userReputation >= 30 ? 'silver' : 'bronze'} score={review.userReputation} />
            </div>
            <span className="text-xs text-gray-500">{timeAgo(review.createdAt)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-yellow-400 text-sm">★ {review.rating}</span>
          <TrustBadge score={review.credibilityScore} size="sm" />
        </div>
      </div>

      <p className="text-sm text-gray-300 leading-relaxed mb-3">{review.content}</p>

      {review.proofType !== 'none' && (
        <div className="flex items-center gap-1 mb-3">
          <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {review.proofType === 'purchase' ? 'Purchase Verified' : review.proofType === 'photo' ? 'Photo Proof' : 'Video Proof'}
          </span>
          {review.onchainHash && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20">
              On-chain
            </span>
          )}
        </div>
      )}

      {showAnalysis && <AIAnalysisPanel analysis={analysis} />}

      <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
        <button className="hover:text-white transition-colors flex items-center gap-1">
          <span>♡</span> {review.likes}
        </button>
        <button className="hover:text-white transition-colors">★ Save</button>
        <button className="hover:text-red-400 transition-colors">Report</button>
      </div>
    </div>
  );
}

// --- Trust Score Dashboard ---

export function TrustDashboard({ productId }: { productId: string }) {
  const breakdown = productId === '1' ? MOCK_TRUST_BREAKDOWN : {
    overall: 68 + Math.floor(Math.random() * 30),
    adRisk: 10 + Math.floor(Math.random() * 25),
    spamRisk: 5 + Math.floor(Math.random() * 20),
    authenticRatio: 55 + Math.floor(Math.random() * 35),
    reviewDiversity: 65 + Math.floor(Math.random() * 30),
    reviewerCredibility: 60 + Math.floor(Math.random() * 35),
  };

  return (
    <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-white">Trust Analysis</h3>
        <TrustBadge score={breakdown.overall / 100} label="Overall" />
      </div>

      <div className="space-y-3">
        {[
          { label: 'Ad/Sponsored Risk', value: breakdown.adRisk / 100, inverted: false },
          { label: 'Spam/Bot Risk', value: breakdown.spamRisk / 100, inverted: false },
          { label: 'Authentic Reviews', value: breakdown.authenticRatio / 100, inverted: false },
          { label: 'Review Diversity', value: breakdown.reviewDiversity / 100, inverted: false },
          { label: 'Reviewer Credibility', value: breakdown.reviewerCredibility / 100, inverted: false },
        ].map(item => (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">{item.label}</span>
              <span className="text-gray-300 font-mono">{item.value >= 0.5 || !item.inverted ? `${Math.round(item.value * 100)}%` : `${Math.round((1 - item.value) * 100)}%`}</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all duration-1000',
                  item.value >= 0.7 ? 'bg-emerald-400' :
                  item.value >= 0.5 ? 'bg-green-400' :
                  item.value >= 0.3 ? 'bg-yellow-400' :
                  'bg-red-400'
                )}
                style={{ width: `${item.value * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
