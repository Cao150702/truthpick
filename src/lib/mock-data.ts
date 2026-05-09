import type { Product, Review, User, TrustScoreBreakdown } from '@/types';

// Mock data for demo — in production, this comes from Supabase

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'AirPods Pro 2',
    category: 'Audio',
    brand: 'Apple',
    coverImage: '',
    tags: ['wireless', 'anc', 'apple'],
    trustScore: 0.92,
    reviewCount: 1247,
    avgRating: 4.6,
    createdAt: '2025-06-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Sony WH-1000XM5',
    category: 'Audio',
    brand: 'Sony',
    coverImage: '',
    tags: ['headphones', 'anc', 'sony'],
    trustScore: 0.88,
    reviewCount: 893,
    avgRating: 4.5,
    createdAt: '2025-05-15T00:00:00Z',
  },
  {
    id: '3',
    name: 'Keychron Q1 Pro',
    category: 'Keyboard',
    brand: 'Keychron',
    coverImage: '',
    tags: ['mechanical', 'wireless', 'qmk'],
    trustScore: 0.85,
    reviewCount: 456,
    avgRating: 4.7,
    createdAt: '2025-04-20T00:00:00Z',
  },
  {
    id: '4',
    name: 'Framework Laptop 16',
    category: 'Laptop',
    brand: 'Framework',
    coverImage: '',
    tags: ['laptop', 'modular', 'repairable'],
    trustScore: 0.94,
    reviewCount: 312,
    avgRating: 4.8,
    createdAt: '2025-07-01T00:00:00Z',
  },
  {
    id: '5',
    name: 'Rode NT-USB+',
    category: 'Microphone',
    brand: 'Rode',
    coverImage: '',
    tags: ['microphone', 'usb', 'streaming'],
    trustScore: 0.78,
    reviewCount: 201,
    avgRating: 4.3,
    createdAt: '2025-03-10T00:00:00Z',
  },
  {
    id: '6',
    name: 'Anker 737 Power Bank',
    category: 'Accessories',
    brand: 'Anker',
    coverImage: '',
    tags: ['power-bank', 'fast-charge', 'portable'],
    trustScore: 0.82,
    reviewCount: 678,
    avgRating: 4.4,
    createdAt: '2025-08-05T00:00:00Z',
  },
];

export const MOCK_REVIEWS: Record<string, Review[]> = {
  '1': [
    {
      id: 'r1',
      productId: '1',
      userId: 'u1',
      userName: 'cryptodev.eth',
      userAvatar: '',
      userReputation: 165,
      content: 'Active Noise Cancellation is significantly better than the original. The adaptive transparency mode is impressive — I can have conversations without removing the earbuds. Battery life hits the claimed 6 hours with ANC on. My only complaint is the case is slightly larger than needed.',
      rating: 4.5,
      proofType: 'purchase',
      aiRiskScore: 0.12,
      credibilityScore: 0.88,
      adProbability: 0.08,
      authenticityScore: 0.91,
      spamRisk: 0.05,
      onchainHash: '0xabc123...',
      likes: 42,
      createdAt: '2025-09-01T14:30:00Z',
    },
    {
      id: 'r2',
      productId: '1',
      userId: 'u2',
      userName: 'techreviewer99',
      userAvatar: '',
      userReputation: 115,
      content: 'Good product overall. Sound quality is great, ANC works well. But honestly, for this price point I expected better. The fit could be improved for smaller ears.',
      rating: 4,
      proofType: 'none',
      aiRiskScore: 0.25,
      credibilityScore: 0.72,
      adProbability: 0.15,
      authenticityScore: 0.75,
      spamRisk: 0.12,
      onchainHash: null,
      likes: 18,
      createdAt: '2025-09-03T09:15:00Z',
    },
    {
      id: 'r3',
      productId: '1',
      userId: 'u3',
      userName: 'deal_finder_2025',
      userAvatar: '',
      userReputation: 45,
      content: '强烈推荐！绝对必买！闭眼入不亏！安利给所有人！买了才知道有多好！后悔没早买！全网最低价！限时优惠不容错过！官方正品！入手不亏！绝绝子！',
      rating: 5,
      proofType: 'none',
      aiRiskScore: 0.92,
      credibilityScore: 0.08,
      adProbability: 0.95,
      authenticityScore: 0.12,
      spamRisk: 0.88,
      onchainHash: null,
      likes: 3,
      createdAt: '2025-09-05T16:00:00Z',
    },
  ],
};

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    walletAddress: '0x1a2B3c4D5e6F7890AbCdEf1234567890aBcDeF12',
    nickname: 'cryptodev.eth',
    avatar: '',
    reputationScore: 165,
    verifiedLevel: 'trusted',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'u2',
    walletAddress: '0x2b3C4d5E6f7890aBcDeF1234567890AbCdEf1234',
    nickname: 'techreviewer99',
    avatar: '',
    reputationScore: 115,
    verifiedLevel: 'standard',
    createdAt: '2024-06-20T00:00:00Z',
  },
  {
    id: 'u3',
    walletAddress: '0x3c4D5e6F7890AbCdEf1234567890aBcDeF123456',
    nickname: 'deal_finder_2025',
    avatar: '',
    reputationScore: 45,
    verifiedLevel: 'newbie',
    createdAt: '2025-08-01T00:00:00Z',
  },
];

export const MOCK_TRUST_BREAKDOWN: TrustScoreBreakdown = {
  overall: 92,
  adRisk: 12,
  spamRisk: 8,
  authenticRatio: 74,
  reviewDiversity: 88,
  reviewerCredibility: 91,
};

export const MOCK_TRENDING_REVIEWS: Review[] = [
  MOCK_REVIEWS['1'][2], // Suspicious review
  MOCK_REVIEWS['1'][0], // High credibility
];

export const MOCK_TRUST_RECOMMENDATIONS: Product[] = [
  MOCK_PRODUCTS[3], // Framework Laptop — highest trust
  MOCK_PRODUCTS[0], // AirPods Pro — high trust
  MOCK_PRODUCTS[2], // Keychron Q1
];

export const MOCK_TOP_USERS: User[] = [
  MOCK_USERS[0],
  MOCK_USERS[1],
];
