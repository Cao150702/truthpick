import { NextResponse } from 'next/server';
import type { TrustScoreBreakdown } from '@/types';

// In production, this would aggregate all reviews for a product
// from Supabase and compute trust metrics

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get('productId');

  if (!productId) {
    return NextResponse.json({ error: 'productId is required' }, { status: 400 });
  }

  // Mock trust score calculation
  // Production: aggregate AI analysis results from all reviews
  const breakdown: TrustScoreBreakdown = {
    overall: 72 + Math.floor(Math.random() * 25),
    adRisk: 5 + Math.floor(Math.random() * 30),
    spamRisk: 3 + Math.floor(Math.random() * 20),
    authenticRatio: 50 + Math.floor(Math.random() * 40),
    reviewDiversity: 60 + Math.floor(Math.random() * 35),
    reviewerCredibility: 55 + Math.floor(Math.random() * 40),
  };

  // Normalize overall to ensure it reflects the components
  const weightedSum =
    (1 - breakdown.adRisk / 100) * 0.25 +
    (1 - breakdown.spamRisk / 100) * 0.2 +
    (breakdown.authenticRatio / 100) * 0.25 +
    (breakdown.reviewDiversity / 100) * 0.15 +
    (breakdown.reviewerCredibility / 100) * 0.15;

  breakdown.overall = Math.round(weightedSum * 100);

  return NextResponse.json({
    productId,
    ...breakdown,
    updatedAt: new Date().toISOString(),
  });
}
