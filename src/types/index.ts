export interface User {
  id: string;
  walletAddress: string;
  nickname: string;
  avatar: string;
  reputationScore: number;
  verifiedLevel: 'bronze' | 'silver' | 'gold' | 'diamond';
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

export type ReputationLevel = 'bronze' | 'silver' | 'gold' | 'diamond';

export const REPUTATION_THRESHOLDS: Record<ReputationLevel, { min: number; label: string; color: string }> = {
  bronze: { min: 0, label: 'Bronze', color: '#CD7F32' },
  silver: { min: 30, label: 'Silver', color: '#C0C0C0' },
  gold: { min: 60, label: 'Gold', color: '#FFD700' },
  diamond: { min: 85, label: 'Diamond', color: '#B9F2FF' },
};
