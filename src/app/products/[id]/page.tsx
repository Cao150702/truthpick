import { Navbar, ReviewCard } from '@/components/ui-components';
import { TrustDashboard } from '@/components/ui-components';
import { TrustBadge } from '@/components/trust-components';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { notFound } from 'next/navigation';

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = MOCK_PRODUCTS.find(p => p.id === params.id);
  if (!product) notFound();

  const reviews = MOCK_REVIEWS[params.id] ?? [];

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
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

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 min-w-[280px]">
                {[
                  { label: 'Authentic', value: '74%', color: 'text-emerald-400' },
                  { label: 'Ad Risk', value: '12%', color: 'text-orange-400' },
                  { label: 'Spam Risk', value: '8%', color: 'text-yellow-400' },
                  { label: 'On-chain', value: '342', color: 'text-brand-400' },
                ].map(s => (
                  <div key={s.label} className="bg-surface/50 rounded-xl p-3 text-center border border-gray-800/30">
                    <div className={cn('text-lg font-bold font-mono', s.color)}>{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Reviews */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Reviews</h2>
                <div className="flex gap-2">
                  {['All', 'Verified', 'On-chain'].map((filter, i) => (
                    <button
                      key={filter}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs transition-all',
                        i === 0
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      )}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {reviews.map(review => (
                <ReviewCard key={review.id} review={review} showAnalysis />
              ))}

              {reviews.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No reviews yet. Be the first to share your experience.
                </div>
              )}

              {/* Write Review CTA */}
              <div className="bg-surface-100/30 rounded-2xl border border-dashed border-gray-700/50 p-6 text-center">
                <p className="text-sm text-gray-400 mb-3">Share your honest experience</p>
                <button className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-sm transition-all">
                  Write a Review
                </button>
              </div>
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
