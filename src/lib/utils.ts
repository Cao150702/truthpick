import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatScore(score: number): string {
  return `${Math.round(score * 100)}%`;
}

export function getTrustColor(score: number): string {
  if (score >= 0.8) return 'text-emerald-400';
  if (score >= 0.6) return 'text-green-400';
  if (score >= 0.4) return 'text-yellow-400';
  if (score >= 0.2) return 'text-orange-400';
  return 'text-red-400';
}

export function getTrustBg(score: number): string {
  if (score >= 0.8) return 'bg-emerald-400';
  if (score >= 0.6) return 'bg-green-400';
  if (score >= 0.4) return 'bg-yellow-400';
  if (score >= 0.2) return 'bg-orange-400';
  return 'bg-red-400';
}

export function getRiskLabel(risk: number): string {
  if (risk <= 0.15) return 'Low Risk';
  if (risk <= 0.35) return 'Moderate';
  if (risk <= 0.6) return 'Suspicious';
  return 'High Risk';
}

export function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d ago`;
  return `${Math.floor(seconds / 2592000)}mo ago`;
}

export function ratingStars(rating: number): string {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(empty);
}
