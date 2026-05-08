import { Navbar, ReviewCard } from '@/components/ui-components';
import { ReputationBadge, TrustBadge } from '@/components/trust-components';
import { MOCK_USERS, MOCK_REVIEWS } from '@/lib/mock-data';
import { cn, formatAddress } from '@/lib/utils';
import { notFound } from 'next/navigation';

interface UserPageProps {
  params: { id: string };
}

export default function UserPage({ params }: UserPageProps) {
  const user = MOCK_USERS.find(u => u.id === params.id);
  if (!user) notFound();

  // Get all reviews by this user
  const allReviews = Object.values(MOCK_REVIEWS).flat().filter(r => r.userId === user.id);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          {/* User Profile Card */}
          <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-8 mb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-2xl text-white font-bold shrink-0">
                {user.nickname.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-white mb-1">{user.nickname}</h1>
                <p className="text-sm text-gray-500 font-mono mb-3">{formatAddress(user.walletAddress)}</p>
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <ReputationBadge level={user.verifiedLevel} score={user.reputationScore} />
                  <span className="text-xs text-gray-500">Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Reputation', value: user.reputationScore, display: `${user.reputationScore}/100` },
              { label: 'Reviews', value: allReviews.length, display: String(allReviews.length) },
              { label: 'Avg Credibility', value: allReviews.length > 0 ? allReviews.reduce((a, r) => a + r.credibilityScore, 0) / allReviews.length : 0, display: allReviews.length > 0 ? `${Math.round(allReviews.reduce((a, r) => a + r.credibilityScore, 0) / allReviews.length * 100)}%` : 'N/A' },
              { label: 'On-chain', value: allReviews.filter(r => r.onchainHash).length, display: String(allReviews.filter(r => r.onchainHash).length) },
            ].map(s => (
              <div key={s.label} className="bg-surface-100/50 rounded-xl border border-gray-800/50 p-4 text-center">
                <div className="text-lg font-bold text-white font-mono">{s.display}</div>
                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Credibility Trend */}
          <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6 mb-6">
            <h2 className="text-sm font-medium text-white mb-4">Credibility Trend</h2>
            <div className="flex items-end gap-1 h-24">
              {[65, 70, 68, 75, 80, 78, 85, 82, 88, 85, 90, user.reputationScore].map((v, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end">
                  <div
                    className={cn(
                      'rounded-t-sm transition-all',
                      i === 11 ? 'bg-brand-400' : 'bg-gray-700'
                    )}
                    style={{ height: `${v}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>Jan</span>
              <span>Dec</span>
            </div>
          </div>

          {/* Reviews */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-white">Reviews ({allReviews.length})</h2>
            {allReviews.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
            {allReviews.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                This user hasn&apos;t written any reviews yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
