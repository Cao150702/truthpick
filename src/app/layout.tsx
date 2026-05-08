import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TruthPick — Decentralized Trust Layer for Product Reviews',
  description: 'Rebuilding trust in online recommendations through verifiable reputation and AI-assisted authenticity analysis.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-surface text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
