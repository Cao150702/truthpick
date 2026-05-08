import { ethers } from 'ethers';

// Simple content hashing for on-chain proof
// In production, this would submit to a smart contract on Polygon/Base

export async function hashContent(content: string): Promise<string> {
  return ethers.keccak256(ethers.toUtf8Bytes(content));
}

export function verifyHash(content: string, hash: string): boolean {
  const computed = ethers.keccak256(ethers.toUtf8Bytes(content));
  return computed === hash;
}

export interface OnchainProof {
  txHash: string;
  contentHash: string;
  timestamp: number;
  blockNumber: number;
  chainId: number;
}

// Mock on-chain submission for demo
// Production: call smart contract via ethers.js
export async function submitToChain(content: string): Promise<OnchainProof> {
  const contentHash = await hashContent(content);
  const timestamp = Date.now();

  // In production, this would be:
  // const provider = new ethers.JsonRpcProvider(RPC_URL);
  // const signer = await provider.getSigner();
  // const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
  // const tx = await contract.submitReview(contentHash);

  return {
    txHash: `0x${contentHash.slice(2, 10)}...${contentHash.slice(-8)}`,
    contentHash,
    timestamp,
    blockNumber: Math.floor(Math.random() * 1000000) + 50000000,
    chainId: 137, // Polygon
  };
}

export function getExplorerUrl(txHash: string, chainId: number = 137): string {
  const explorers: Record<number, string> = {
    137: 'https://polygonscan.com',
    8453: 'https://basescan.org',
    1: 'https://etherscan.io',
  };
  const base = explorers[chainId] ?? 'https://etherscan.io';
  return `${base}/tx/${txHash}`;
}
