import OpenAI from 'openai';
import { z } from 'zod';

let _openai: OpenAI | null = null;

export function getOpenAI(): OpenAI {
  if (!_openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error('OPENAI_API_KEY is not configured');
    _openai = new OpenAI({ apiKey });
  }
  return _openai;
}

// --- Schemas ---

export const ReviewInputSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  content: z.string().min(10, 'Review must be at least 10 characters').max(2000, 'Review too long'),
  rating: z.number().min(1).max(5),
  proofType: z.enum(['none', 'purchase', 'photo', 'video']),
  walletAddress: z.string().optional(),
});

export const AnalyzeResponseSchema = z.object({
  adProbability: z.number().min(0).max(1),
  authenticityScore: z.number().min(0).max(1),
  spamRisk: z.number().min(0).max(1),
  isAdLike: z.boolean(),
  isEmotionalExtreme: z.boolean(),
  isTemplated: z.boolean(),
  summary: z.string(),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
});
