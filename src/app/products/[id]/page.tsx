'use client';

import { Navbar, ReviewCard, TrustDashboard } from '@/components/ui-components';
import { TrustBadge } from '@/components/trust-components';
import { WriteReviewForm } from '@/components/write-review-form';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const [filter, setFilter] = useState<'all' | 'verified' | 'onchain'>('all');

  const product = MOCK_PRODUCTS.find(p => p.id === params.id);
  if (!product) return null;

  const reviews = MOCK_REVIEWS[params.id] ?? [];

  const filtered = filter === 'all'
    ? reviews
    : filter === 'verified'
      ? reviews.filter(r => r.proofType !== 'none')
      : reviews.filter(r => r.onchainHash !== null);

  // Dynamic stats from actual reviews
  const authenticCount = reviews.filter(r => r.credibilityScore > 0.5).length;
  const authenticPct = reviews.length > 0 ? Math.round((authenticCount / reviews.length) * 100) : 0;
  const avgAdRisk = reviews.length > 0 ? Math.round(reviews.reduce((a, r) => a + r.adProbability, 0) / reviews.length * 100) : 0;
  const avgSpamRisk = reviews.length > 0 ? Math.round(reviews.reduce((a, r) => a + r.spamRisk, 0) / reviews.length * 100) : 0;
  const onchainCount = reviews.filter(r => r.onchainHash).length;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-300">{product.name}</span>
          </div>

          {/* Product Header */}
          <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-8 mb-6">
            <div className="flex flex-col md:flex-row items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">{product.category}</span>
                  <span className="text-xs text-gray-500">{product.brand}</span>
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">{product.name}</h1>
                <p className="text-sm text-gray-400 mb-4">{product.reviewCount} verified reviews</p>
                <div className="flex items-center gap-4">
                  <TrustBadge score={product.trustScore} label="Trust Score" size="lg" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400 text-lg">★</span>
                      <span className="text-white font-semibold text-lg">{product.avgRating}</span>
                      <span className="text-gray-500 text-sm">/ 5.0</span>
                    </div>
                    <span className="text-xs text-gray-500">Average Rating</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats - dynamic from review data */}
              <div className="grid grid-cols-2 gap-3 min-w-[280px]">
                <div className="bg-surface/50 rounded-xl p-3 text-center border border-gray-800/30">
                  <div className="text-lg font-bold font-mono text-emerald-400">{authenticPct}%</div>
                  <div className="text-xs text-gray-500">Authentic</div>
                </div>
                <div className="bg-surface/50 rounded-xl p-3 text-center border border-gray-800/30">
                  <div className={cn('text-lg font-bold font-mono', avgAdRisk <= 20 ? 'text-emerald-400' : avgAdRisk <= 40 ? 'text-yellow-400' : 'text-red-400')}>{avgAdRisk}%</div>
                  <div className="text-xs text-gray-500">Ad Risk</div>
                </div>
                <div className="bg-surface/50 rounded-xl p-3 text-center border border-gray-800/30">
                  <div className={cn('text-lg font-bold font-mono', avgSpamRisk <= 20 ? 'text-emerald-400' : avgSpamRisk <= 40 ? 'text-yellow-400' : 'text-red-400')}>{avgSpamRisk}%</div>
                  <div className="text-xs text-gray-500">Spam Risk</div>
                </div>
                <div className="bg-surface/50 rounded-xl p-3 text-center border border-gray-800/30">
                  <div className="text-lg font-bold font-mono text-brand-400">{onchainCount}</div>
                  <div className="text-xs text-gray-500">On-chain</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Reviews */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Reviews ({filtered.length})</h2>
                <div className="flex gap-2">
                  {(['all', 'verified', 'onchain'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs transition-all capitalize',
                        filter === f
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      )}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {filtered.map(review => (
                <ReviewCard key={review.id} review={review} showAnalysis />
              ))}

              {filtered.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  {filter === 'all' ? 'No reviews yet. Be the first to share your experience.' : `No ${filter} reviews found.`}
                </div>
              )}

              {/* Write Review */}
              <WriteReviewForm productId={product.id} productName={product.name} />
            </div>

            {/* Trust Dashboard Sidebar */}
            <div className="space-y-6">
              <TrustDashboard productId={product.id} />

              {/* Tags */}
              <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5">
                <h3 className="text-sm font-medium text-white mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-gray-800 text-gray-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
