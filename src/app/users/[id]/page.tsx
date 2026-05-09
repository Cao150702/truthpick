'use client';

import { Navbar } from '@/components/ui-components';
import { TrustBadge, ReputationBadge } from '@/components/trust-components';
import { MOCK_USERS, MOCK_REVIEWS } from '@/lib/mock-data';
import { ReviewCard } from '@/components/ui-components';
import { cn, formatAddress, timeAgo } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';

interface UserPageProps {
  params: { id: string };
}

export default function UserPage({ params }: UserPageProps) {
  const [tab, setTab] = useState<'reviews' | 'activity' | 'badges'>('reviews');
  const user = MOCK_USERS.find(u => u.id === params.id);
  if (!user) return null;

  const allReviews = Object.values(MOCK_REVIEWS).flat().filter(r => r.userId === user.id);

  const avgCredibility = allReviews.length > 0
    ? allReviews.reduce((a, r) => a + r.credibilityScore, 0) / allReviews.length
    : 0;
  const onchainReviews = allReviews.filter(r => r.onchainHash).length;
  const fakeFlags = allReviews.filter(r => r.credibilityScore < 0.3).length;
  const reputationTrend = [90, 100, 105, 115, 120, 130, 135, 145, 150, 155, 160, user.reputationScore];

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-300">{user.nickname}</span>
          </div>

          {/* User Profile Card */}
          <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-8 mb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-2xl text-white font-bold shrink-0">
                {user.nickname.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-white mb-1">{user.nickname}</h1>
                <p className="text-sm text-gray-500 font-mono mb-3">{formatAddress(user.walletAddress)}</p>
                <div className="flex items-center gap-3 justify-center sm:justify-start flex-wrap">
                  <ReputationBadge level={user.verifiedLevel} score={user.reputationScore} />
                  <span className="text-xs text-gray-500">Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid - enriched */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="bg-surface-100/50 rounded-xl border border-gray-800/50 p-4 text-center">
              <div className="text-lg font-bold text-white font-mono">{user.reputationScore}</div>
              <div className="text-xs text-gray-500 mt-1">Reputation</div>
            </div>
            <div className="bg-surface-100/50 rounded-xl border border-gray-800/50 p-4 text-center">
              <div className="text-lg font-bold text-white font-mono">{allReviews.length}</div>
              <div className="text-xs text-gray-500 mt-1">Reviews</div>
            </div>
            <div className="bg-surface-100/50 rounded-xl border border-gray-800/50 p-4 text-center">
              <div className={cn('text-lg font-bold font-mono', avgCredibility >= 0.7 ? 'text-emerald-400' : avgCredibility >= 0.4 ? 'text-yellow-400' : 'text-red-400')}>
                {allReviews.length > 0 ? `${Math.round(avgCredibility * 100)}%` : 'N/A'}
              </div>
              <div className="text-xs text-gray-500 mt-1">Avg Credibility</div>
            </div>
            <div className="bg-surface-100/50 rounded-xl border border-gray-800/50 p-4 text-center">
              <div className="text-lg font-bold text-brand-400 font-mono">{onchainReviews}</div>
              <div className="text-xs text-gray-500 mt-1">On-chain</div>
            </div>
          </div>

          {/* Credibility Trend */}
          <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6 mb-6">
            <h2 className="text-sm font-medium text-white mb-4">Credibility Trend</h2>
            <div className="flex items-end gap-1 h-24">
              {reputationTrend.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end">
                  <div
                    className={cn(
                      'rounded-t-sm transition-all',
                      i === 11 ? 'bg-brand-400' : 'bg-gray-700'
                    )}
                    style={{ height: `${Math.min(100, Math.round((v / 300) * 100))}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>Jan</span>
              <span>Dec</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-4 bg-gray-900/50 rounded-xl p-1">
            {(['reviews', 'activity', 'badges'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  'flex-1 py-2 rounded-lg text-xs font-medium transition-all capitalize',
                  tab === t ? 'bg-gray-800 text-white' : 'text-gray-500 hover:text-gray-300'
                )}
              >
                {t} {t === 'reviews' ? `(${allReviews.length})` : ''}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {tab === 'reviews' && (
            <div className="space-y-4">
              {allReviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
              {allReviews.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  This user hasn&apos;t written any reviews yet.
                </div>
              )}
            </div>
          )}

          {tab === 'activity' && (
            <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6">
              <div className="space-y-4">
                {allReviews.slice(0, 5).map(review => (
                  <div key={review.id} className="flex items-start gap-3 text-sm">
                    <span className="text-xs text-gray-600 font-mono w-16 shrink-0">{timeAgo(review.createdAt)}</span>
                    <span className="text-gray-400">
                      Reviewed <span className="text-gray-300">Product</span> —
                      rated <span className="text-yellow-400">★ {review.rating}</span>
                      <span className={cn('ml-2 font-mono', review.credibilityScore >= 0.7 ? 'text-emerald-400' : 'text-red-400')}>
                        ({Math.round(review.credibilityScore * 100)}% cred)
                      </span>
                    </span>
                  </div>
                ))}
                {allReviews.length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm">No activity yet</div>
                )}
              </div>
            </div>
          )}

          {tab === 'badges' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { name: 'Early Adopter', desc: 'Joined in first year', unlocked: true },
                { name: 'On-chain Pioneer', desc: '3+ on-chain reviews', unlocked: onchainReviews >= 3 },
                { name: 'Trusted Voice', desc: '151+ reputation', unlocked: user.reputationScore >= 151 },
                { name: 'Verified Buyer', desc: 'Purchase proof attached', unlocked: allReviews.some(r => r.proofType === 'purchase') },
                { name: 'Consistent', desc: '10+ reviews', unlocked: allReviews.length >= 10 },
                { name: 'No Flags', desc: 'Zero fake detections', unlocked: fakeFlags === 0 },
              ].map(badge => (
                <div
                  key={badge.name}
                  className={cn(
                    'rounded-xl border p-4 text-center transition-all',
                    badge.unlocked
                      ? 'bg-brand-500/5 border-brand-500/20'
                      : 'bg-gray-900/30 border-gray-800/30 opacity-50'
                  )}
                >
                  <div className={cn(
                    'text-lg mb-1',
                    badge.unlocked ? '' : 'grayscale'
                  )}>
                    {badge.unlocked ? '◆' : '◇'}
                  </div>
                  <div className={cn('text-xs font-medium', badge.unlocked ? 'text-white' : 'text-gray-500')}>
                    {badge.name}
                  </div>
                  <div className="text-xs text-gray-600 mt-0.5">{badge.desc}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
