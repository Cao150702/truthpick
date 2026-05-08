# TruthPick

**Decentralized Trust Layer for Product Reviews**

Rebuilding trust in online recommendations through verifiable reputation and AI-assisted authenticity analysis.

## The Problem

Today's product reviews are broken:

- 🚫 **Ads disguised as reviews** — Paid content masquerading as genuine opinions
- 🚫 **Review farms** — Bots generating fake reviews at scale
- 🚫 **Deleted criticism** — Platforms removing negative feedback
- 🚫 **No accountability** — Anonymous reviewers face no consequences

## The Solution

TruthPick creates an **immutable, AI-verified trust layer** for product reviews:

- 🔗 **On-chain proof** — Reviews are hashed and stored on Polygon, making them tamper-proof
- 🤖 **AI authenticity analysis** — Every review is scored for ad probability, spam risk, and authenticity
- 📊 **Reputation system** — Reviewers build long-term credibility scores
- 🛡️ **Transparent trust metrics** — See the trust breakdown for every product

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Frontend                         │
│            Next.js 14 + Tailwind CSS                │
├─────────────────────────────────────────────────────┤
│                    API Layer                        │
│         ┌──────────┬──────────────┐                │
│         │  /analyze │  /review     │                │
│         │ AI + Rules│  On-chain    │                │
│         └──────────┴──────────────┘                │
├─────────────────────────────────────────────────────┤
│                  Services                           │
│  ┌──────────┐  ┌────────────┐  ┌────────────────┐ │
│  │  OpenAI  │  │  ethers.js │  │   Supabase     │ │
│  │   GPT-4  │  │  Polygon   │  │   Database     │ │
│  └──────────┘  └────────────┘  └────────────────┘ │
├─────────────────────────────────────────────────────┤
│                  Blockchain                         │
│              Polygon / Base                         │
└─────────────────────────────────────────────────────┘
```

## AI Analysis Pipeline

Every review goes through a **hybrid scoring system**:

### 1. Rule-Based Pre-Screening (Fast / Free)
- Keyword matching for ad signals (28+ patterns)
- Regex detection for spam patterns
- Emotional extreme detection
- Template detection
- Content length and specificity scoring

### 2. AI Deep Analysis (Semantic / Accurate)
- GPT-4o-mini analysis of review content
- Ad probability scoring
- Authenticity assessment
- Pros/cons extraction
- Summary generation

### 3. Weighted Merge (40% rules + 60% AI)
```typescript
adProbability = rules.adSignal * 0.4 + ai.adProbability * 0.6
authenticityScore = rules.credibilityBase * 0.4 + ai.authenticityScore * 0.6
credibilityScore = authenticityScore - riskPenalty * 0.5
```

## Trust Score Calculation

Product trust scores aggregate multiple signals:

| Factor | Weight |
|--------|--------|
| Ad/Sponsored Risk (inverse) | 25% |
| Spam/Bot Risk (inverse) | 20% |
| Authentic Review Ratio | 25% |
| Review Diversity | 15% |
| Reviewer Credibility | 15% |

## On-Chain Proof

Review content is hashed using keccak256 and submitted to Polygon:

```typescript
const contentHash = ethers.keccak256(ethers.toUtf8Bytes(reviewContent));
// Submitted to TruthPick smart contract
```

This ensures:
- Reviews cannot be silently modified
- Platform cannot delete content
- Publicly verifiable on Polygonscan

## Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Supabase
- **AI**: OpenAI GPT-4o-mini, Zod validation
- **Web3**: ethers.js, Polygon
- **Storage**: Supabase Storage, IPFS (planned)

## Pages

- **Home** — Trending red flags, AI trust picks, hot products
- **Product Detail** — Trust dashboard, AI analysis, review list
- **User Profile** — Reputation badge, credibility trend, review history

## Future Roadmap

1. Video review on-chain proof
2. Purchase receipt verification
3. Review NFTs (ERC-721)
4. Decentralized reputation protocol
5. AI anti-bot relationship graph

## License

MIT
