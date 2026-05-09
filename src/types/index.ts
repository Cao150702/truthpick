export type ReputationLevel = 'newbie' | 'standard' | 'trusted' | 'expert';

export type ReputationEventType =
  | 'helpful_mark'
  | 'purchase_proof_attached'
  | 'ai_trust_passed'
  | 'account_age_90_days'
  | 'confirmed_ad_report'
  | 'burst_duplicate_review'
  | 'ai_low_trust';

export interface ReputationEvent {
  type: ReputationEventType;
  count?: number;
}

export interface User {
  id: string;
  walletAddress: string;
  nickname: string;
  avatar: string;
  reputationScore: number;
  verifiedLevel: ReputationLevel;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  coverImage: string;
  tags: string[];
  trustScore: number;
  reviewCount: number;
  avgRating: number;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userReputation: number;
  content: string;
  rating: number;
  proofType: 'none' | 'purchase' | 'photo' | 'video';
  aiRiskScore: number;
  credibilityScore: number;
  adProbability: number;
  authenticityScore: number;
  spamRisk: number;
  onchainHash: string | null;
  likes: number;
  createdAt: string;
}

export interface AIAnalysis {
  adProbability: number;
  authenticityScore: number;
  spamRisk: number;
  isAdLike: boolean;
  isEmotionalExtreme: boolean;
  isTemplated: boolean;
  summary: string;
  pros: string[];
  cons: string[];
}

export interface TrustScoreBreakdown {
  overall: number;
  adRisk: number;
  spamRisk: number;
  authenticRatio: number;
  reviewDiversity: number;
  reviewerCredibility: number;
}

export interface ReviewInput {
  productId: string;
  content: string;
  rating: number;
  proofType: 'none' | 'purchase' | 'photo' | 'video';
  walletAddress?: string;
}

export const REPUTATION_INITIAL_SCORE = 100;

export const REPUTATION_EVENT_DELTAS: Record<ReputationEventType, number> = {
  helpful_mark: 5,
  purchase_proof_attached: 15,
  ai_trust_passed: 10,
  account_age_90_days: 20,
  confirmed_ad_report: -30,
  burst_duplicate_review: -20,
  ai_low_trust: -15,
};

export const REPUTATION_THRESHOLDS: Record<ReputationLevel, { min: number; label: string; weight: number; badge: string; color: string }> = {
  newbie: { min: 0, label: '新手', weight: 0.5, badge: 'NEWBIE', color: '#94A3B8' },
  standard: { min: 61, label: '普通', weight: 1, badge: 'STANDARD', color: '#C0C0C0' },
  trusted: { min: 151, label: '可信', weight: 1.5, badge: '认证用户', color: '#22C55E' },
  expert: { min: 300, label: '专家', weight: 1.5, badge: 'EXPERT', color: '#B9F2FF' },
};
