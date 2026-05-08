import { NextResponse } from 'next/server';
import { submitToChain } from '@/lib/chain';

export async function POST(req: Request) {
  try {
    const { content } = await req.json();

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Review content is required' }, { status: 400 });
    }

    const proof = await submitToChain(content);

    return NextResponse.json({
      success: true,
      proof: {
        txHash: proof.txHash,
        contentHash: proof.contentHash,
        timestamp: proof.timestamp,
        blockNumber: proof.blockNumber,
        chainId: proof.chainId,
        explorerUrl: `https://polygonscan.com/tx/${proof.txHash}`,
      },
    });
  } catch (error) {
    console.error('On-chain submission error:', error);
    return NextResponse.json(
      { error: 'On-chain submission failed' },
      { status: 500 }
    );
  }
}
