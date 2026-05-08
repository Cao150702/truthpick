import { NextResponse } from 'next/server';
import { getOpenAI, ReviewInputSchema, AnalyzeResponseSchema } from '@/lib/openai';
import { ANALYZE_REVIEW_PROMPT } from '@/lib/prompts';
import { analyzeReviewRules, mergeRuleAndAI } from '@/lib/scoring';
import { calculateCredibilityScore } from '@/lib/scoring';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ReviewInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { content, rating, proofType } = parsed.data;

    // Step 1: Fast rule-based analysis
    const rules = analyzeReviewRules(content);

    // Step 2: AI analysis (if API key available)
    let aiAnalysis = {};
    try {
      const openai = getOpenAI();
      const prompt = ANALYZE_REVIEW_PROMPT
        .replace('{{REVIEW_CONTENT}}', content)
        .replace('{{RATING}}', String(rating))
        .replace('{{PROOF_TYPE}}', proofType);

      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a review authenticity analyst. Respond only in valid JSON.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.3,
        response_format: { type: 'json_object' },
      });

      const raw = response.choices[0]?.message?.content;
      if (raw) {
        const parsed = AnalyzeResponseSchema.safeParse(JSON.parse(raw));
        if (parsed.success) aiAnalysis = parsed.data;
      }
    } catch {
      // AI unavailable — fall back to rules-only
      aiAnalysis = {
        summary: 'AI analysis unavailable. Showing rule-based results.',
        pros: [],
        cons: [],
      };
    }

    // Step 3: Merge results
    const merged = mergeRuleAndAI(rules, aiAnalysis);

    // Step 4: Calculate credibility
    const credibilityScore = calculateCredibilityScore(merged);

    return NextResponse.json({
      ...merged,
      credibilityScore,
      ruleBased: {
        adSignal: rules.adSignal,
        spamSignal: rules.spamSignal,
        emotionalSignal: rules.emotionalSignal,
        templateSignal: rules.templateSignal,
        credibilityBase: rules.credibilityBase,
      },
    });
  } catch (error) {
    console.error('Review analysis error:', error);
    return NextResponse.json(
      { error: 'Analysis failed' },
      { status: 500 }
    );
  }
}
