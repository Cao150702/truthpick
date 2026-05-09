import {
  REPUTATION_EVENT_DELTAS,
  REPUTATION_INITIAL_SCORE,
  REPUTATION_THRESHOLDS,
  type AIAnalysis,
  type ReputationEvent,
  type ReputationLevel,
} from '@/types';

// Rule-based pre-screening before expensive AI analysis
// Returns scores 0-1 for each signal

interface RuleSignal {
  adSignal: number;
  spamSignal: number;
  emotionalSignal: number;
  templateSignal: number;
  credibilityBase: number;
}

const AD_KEYWORDS = [
  '强烈推荐', '必买', '绝对', '入手不亏', '闭眼入', '绝绝子',
  '买了才知道', '后悔没早买', '安利', '种草', '免费送',
  '限时优惠', '不容错过', '官方正品', '全网最低',
  'highly recommend', 'must buy', 'best ever', 'life changing',
  'game changer', 'unbelievable', 'amazing deal',
];

const SPAM_PATTERNS = [
  /^.{1,5}$/,                    // Too short
  /(.)\1{4,}/,                   // Repeated characters
  /(很|非常|特别|超级).{0,5}(好|棒|赞|强)/, // Excessive praise pattern
  /(一律|全部|所有)好评/,         // Generic positive
];

const EMOTIONAL_EXTREMES = [
  '垃圾', '骗人', '退款', '维权', '举报',
  '史上最差', '千万别买', '黑心',
  'trash', 'scam', 'worst ever', 'never buy',
];

const TEMPLATE_PATTERNS = [
  /优点[:：]\s*\n.*缺点[:：]\s*\n.*总结/,  // Standard template
  /整体来说.*值得购买/,                      // Generic conclusion
  /^总的来说，/,                             // Template opening
];

export function analyzeReviewRules(content: string): RuleSignal {
  const lower = content.toLowerCase();
  let adSignal = 0;
  let spamSignal = 0;
  let emotionalSignal = 0;
  let templateSignal = 0;

  // Ad signal detection
  const adMatches = AD_KEYWORDS.filter(kw => lower.includes(kw.toLowerCase()));
  adSignal = Math.min(1, adMatches.length * 0.25);

  // Spam pattern detection
  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(lower)) {
      spamSignal = Math.min(1, spamSignal + 0.4);
    }
  }

  // Check for excessive exclamation marks or emoji-like patterns
  const exclamations = (content.match(/[!！]{2,}/g) || []).length;
  if (exclamations >= 3) spamSignal = Math.min(1, spamSignal + 0.3);

  // Emotional extreme detection
  const emotionalMatches = EMOTIONAL_EXTREMES.filter(kw => lower.includes(kw.toLowerCase()));
  emotionalSignal = Math.min(1, emotionalMatches.length * 0.3);

  // Template detection
  for (const pattern of TEMPLATE_PATTERNS) {
    if (pattern.test(content)) {
      templateSignal = Math.min(1, templateSignal + 0.5);
    }
  }

  // Base credibility: longer, more specific content = more credible
  let credibilityBase = 0.5;
  if (content.length > 100) credibilityBase += 0.1;
  if (content.length > 300) credibilityBase += 0.1;
  if (content.includes('但是') || content.includes('不过') || content.includes('however')) {
    credibilityBase += 0.15; // Balanced review
  }
  if (/\d/.test(content)) credibilityBase += 0.05; // Contains numbers = specific

  credibilityBase = Math.min(1, credibilityBase);

  return { adSignal, spamSignal, emotionalSignal, templateSignal, credibilityBase };
}

export function mergeRuleAndAI(
  rules: RuleSignal,
  ai: Partial<AIAnalysis>
): AIAnalysis {
  // Weighted merge: 40% rules, 60% AI
  const adProbability = rules.adSignal * 0.4 + (ai.adProbability ?? 0) * 0.6;
  const authenticityScore = rules.credibilityBase * 0.4 + (ai.authenticityScore ?? 0) * 0.6;
  const spamRisk = rules.spamSignal * 0.4 + (ai.spamRisk ?? 0) * 0.6;

  return {
    adProbability: Math.round(adProbability * 100) / 100,
    authenticityScore: Math.round(authenticityScore * 100) / 100,
    spamRisk: Math.round(spamRisk * 100) / 100,
    isAdLike: adProbability > 0.5 || ai.isAdLike === true,
    isEmotionalExtreme: rules.emotionalSignal > 0.5 || ai.isEmotionalExtreme === true,
    isTemplated: rules.templateSignal > 0.5 || ai.isTemplated === true,
    summary: ai.summary ?? '',
    pros: ai.pros ?? [],
    cons: ai.cons ?? [],
  };
}

export function calculateCredibilityScore(analysis: AIAnalysis): number {
  // Credibility = inverse of risks + authenticity bonus
  const riskPenalty = (analysis.adProbability * 0.35 + analysis.spamRisk * 0.35 + (analysis.isTemplated ? 0.3 : 0));
  const credibility = Math.max(0, Math.min(1, analysis.authenticityScore - riskPenalty * 0.5));
  return Math.round(credibility * 100) / 100;
}

export function calculateReputationScore(
  events: ReputationEvent[],
  initialScore = REPUTATION_INITIAL_SCORE
): number {
  const score = events.reduce((total, event) => {
    const count = event.count ?? 1;
    return total + REPUTATION_EVENT_DELTAS[event.type] * count;
  }, initialScore);

  return Math.max(0, score);
}

export function getReputationLevel(score: number): ReputationLevel {
  if (score >= REPUTATION_THRESHOLDS.expert.min) return 'expert';
  if (score >= REPUTATION_THRESHOLDS.trusted.min) return 'trusted';
  if (score >= REPUTATION_THRESHOLDS.standard.min) return 'standard';
  return 'newbie';
}

export function getReviewWeight(reputationScore: number): number {
  return REPUTATION_THRESHOLDS[getReputationLevel(reputationScore)].weight;
}

export function buildReputationEventsForReview(input: {
  proofType: 'none' | 'purchase' | 'photo' | 'video';
  analysis: AIAnalysis;
  helpfulMarks?: number;
  confirmedAdReport?: boolean;
  duplicateReviewBurst?: boolean;
}): ReputationEvent[] {
  const events: ReputationEvent[] = [];

  if (input.helpfulMarks) {
    events.push({ type: 'helpful_mark', count: input.helpfulMarks });
  }

  if (input.proofType === 'purchase') {
    events.push({ type: 'purchase_proof_attached' });
  }

  if (input.analysis.authenticityScore > 0.8) {
    events.push({ type: 'ai_trust_passed' });
  }

  if (input.analysis.authenticityScore < 0.3) {
    events.push({ type: 'ai_low_trust' });
  }

  if (input.confirmedAdReport) {
    events.push({ type: 'confirmed_ad_report' });
  }

  if (input.duplicateReviewBurst) {
    events.push({ type: 'burst_duplicate_review' });
  }

  return events;
}
