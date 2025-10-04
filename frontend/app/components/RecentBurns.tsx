"use client";
import * as React from 'react';
import { useEffect, useState } from 'react';
import { formatUsd, timeAgo, truncateSig } from '../lib/formats';

type Burn = {
  tx_signature: string;
  symbol?: string;
  mint: string;
  amount: number;
  usd_value?: number;
  timestamp: string;
};

export default function RecentBurns() {
  const [burns, setBurns] = useState<Burn[]>([]);
  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000';
    fetch(`${base}/api/burns?limit=25`)
      .then((r) => r.json())
      .then((list: Burn[]) => setBurns(list || []))
      .catch(() => setBurns([]));
  }, []);
  return (
    <div className="bg-glass p-4 shadow-neon mt-8">
      <h2 className="text-neon text-lg font-bold mb-2">Recent Burns</h2>
      <ul className="space-y-2">
        {burns.length === 0 && <li className="text-gray-400 text-sm">No burns yet.</li>}
        {burns.map((b) => (
          <li key={b.tx_signature} className="text-sm flex items-center justify-between">
            <div>
              <span className="text-white">{b.symbol || '—'}</span>
              <span className="text-gray-500 ml-2">{b.amount}</span>
              <span className="text-gray-500 ml-2">{formatUsd(b.usd_value)}</span>
            </div>
            <div className="text-gray-500">
              <a className="underline hover:text-neon" href={`https://solscan.io/tx/${b.tx_signature}`} target="_blank" rel="noreferrer">
                {truncateSig(b.tx_signature)}
              </a>
              <span className="ml-2">{timeAgo(b.timestamp)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
