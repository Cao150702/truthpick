export const ANALYZE_REVIEW_PROMPT = `You are an AI review authenticity analyst for TruthPick, a decentralized product review platform.

Analyze the following product review and determine:

1. **Ad Probability (0-1)**: Does this read like a paid advertisement? Signs: overly promotional language, brand repetition, unnatural enthusiasm, marketing buzzwords.

2. **Authenticity Score (0-1)**: How genuine does this review feel? Signs: specific details, balanced pros/cons, personal experience, natural language.

3. **Spam Risk (0-1)**: Could this be from a review farm? Signs: templated structure, generic phrases, copy-paste feel, low information density.

4. **Emotional Extreme**: Is the tone suspiciously extreme (all praise or all hate with no nuance)?

5. **Templated**: Does it follow a suspiciously uniform structure?

Also extract:
- A brief **summary** of the review's key points
- List of **pros** mentioned (empty array if none)
- List of **cons** mentioned (empty array if none)

Review content:
"""
{{REVIEW_CONTENT}}
"""

Product context:
- Rating: {{RATING}}/5
- Proof type: {{PROOF_TYPE}}

Respond in JSON format:
{
  "adProbability": 0.0,
  "authenticityScore": 0.0,
  "spamRisk": 0.0,
  "isAdLike": false,
  "isEmotionalExtreme": false,
  "isTemplated": false,
  "summary": "",
  "pros": [],
  "cons": []
}`;

export const SUMMARIZE_PRODUCT_PROMPT = `You are an AI product analyst for TruthPick.

Analyze these {{REVIEW_COUNT}} reviews for "{{PRODUCT_NAME}}" and generate a comprehensive trust report.

Reviews:
{{REVIEWS}}

Generate:
1. Overall trust score (0-100)
2. Key pros (top 3-5, most frequently mentioned)
3. Key cons (top 3-5, most frequently mentioned)
4. Ad/inauthentic review percentage
5. A concise buying recommendation (2-3 sentences)

Respond in JSON:
{
  "trustScore": 0,
  "pros": [],
  "cons": [],
  "adPercentage": 0,
  "recommendation": ""
}`;
