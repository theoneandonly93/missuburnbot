"use client";
import * as React from 'react';
import { useEffect, useState } from 'react';

type Token = {
  mint: string;
  symbol?: string;
  total_burned: number;
  current_supply: number;
  percent_burned: number;
};

export default function TokenCard() {
  const [top, setTop] = useState<Token | null>(null);
  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000';
    fetch(`${base}/api/tokens`)
      .then((r) => r.json())
      .then((list: Token[]) => setTop(list?.[0] || null))
      .catch(() => setTop(null));
  }, []);
  return (
    <div className="bg-glass p-4 shadow-neon">
      <h2 className="text-neon text-lg font-bold mb-2">Top Token</h2>
      {top ? (
        <>
          <div className="text-white">{top.symbol || '—'} ({top.mint.slice(0,4)}...)</div>
          <div className="text-white">% Burned: {top.percent_burned.toFixed(4)}%</div>
          <div className="text-white">Total Burned: {top.total_burned}</div>
        </>
      ) : (
        <div className="text-gray-400 text-sm">No data yet.</div>
      )}
    </div>
  );
}
