import { Navbar, ProductCard, ReviewCard } from '@/components/ui-components';
import { TrustBadge, ReputationBadge } from '@/components/trust-components';
import { MOCK_PRODUCTS, MOCK_TRENDING_REVIEWS, MOCK_TRUST_RECOMMENDATIONS, MOCK_TOP_USERS } from '@/lib/mock-data';
import { cn, formatAddress } from '@/lib/utils';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            AI-Powered · Decentralized · Trustless
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4">
            <span className="text-white">Every Review.</span>
            <br />
            <span className="gradient-text">Verified.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            TruthPick is a decentralized trust layer for product reviews.
            No fake reviews. No sponsored content. No deleted criticism.
            Just honest, AI-verified opinions on-chain.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/products/1"
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-brand-500/20"
            >
              Explore Products
            </Link>
            <Link
              href="#how-it-works"
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl font-medium transition-all border border-gray-700"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 px-4 border-y border-gray-800/50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Products Reviewed', value: '12,847' },
            { label: 'Fake Reviews Caught', value: '3,291' },
            { label: 'On-chain Proofs', value: '8,432' },
            { label: 'Avg Trust Score', value: '87%' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-semibold text-white text-center mb-10">How It Works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Write Review', desc: 'Share your experience with any product. Add proof of purchase for higher credibility.' },
              { step: '02', title: 'AI Analysis', desc: 'Every review is instantly analyzed for ad signals, spam risk, and authenticity using hybrid AI + rule engine.' },
              { step: '03', title: 'On-chain Proof', desc: 'Reviews are hashed and stored on Polygon. Tamper-proof, publicly verifiable, permanently recorded.' },
            ].map(item => (
              <div key={item.step} className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6">
                <div className="text-3xl font-bold text-brand-500/30 font-mono mb-3">{item.step}</div>
                <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Red Flags */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
              <span className="text-red-400">⚠</span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Trending Red Flags</h2>
              <p className="text-xs text-gray-500">AI-detected suspicious reviews</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {MOCK_TRENDING_REVIEWS.map(review => (
              <ReviewCard key={review.id} review={review} showAnalysis />
            ))}
          </div>
        </div>
      </section>

      {/* AI Trust Recommendations */}
      <section className="py-16 px-4 bg-surface-100/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <span className="text-emerald-400">✓</span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">AI Trust Picks</h2>
              <p className="text-xs text-gray-500">Highest verified trust scores</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MOCK_TRUST_RECOMMENDATIONS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Hot Products */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
              <span className="text-brand-400">★</span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Hot Products</h2>
              <p className="text-xs text-gray-500">Most reviewed this week</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MOCK_PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Reviewers */}
      <section className="py-16 px-4 bg-surface-100/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <span className="text-yellow-400">◆</span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Top Reviewers</h2>
              <p className="text-xs text-gray-500">Highest reputation scores</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MOCK_TOP_USERS.map(user => (
              <Link
                key={user.id}
                href={`/users/${user.id}`}
                className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5 hover:border-brand-500/30 transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-sm text-white font-bold">
                    {user.nickname.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white group-hover:text-brand-300 transition-colors">
                      {user.nickname}
                    </div>
                    <div className="text-xs text-gray-500 font-mono">{formatAddress(user.walletAddress)}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <ReputationBadge level={user.verifiedLevel} score={user.reputationScore} />
                  <span className="text-xs text-gray-500">Since {new Date(user.createdAt).getFullYear()}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <span className="text-white font-bold text-xs">T</span>
            </div>
            <span className="text-sm text-gray-400">TruthPick</span>
          </div>
          <p className="text-xs text-gray-600">Decentralized Trust Layer · Polygon · Open Source</p>
        </div>
      </footer>
    </div>
  );
}
