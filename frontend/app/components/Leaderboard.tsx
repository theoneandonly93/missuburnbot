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

export default function Leaderboard() {
  const [tokens, setTokens] = useState<Token[]>([]);
  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000';
    fetch(`${base}/api/tokens`)
      .then((r) => r.json())
      .then((list: Token[]) => setTokens(list || []))
      .catch(() => setTokens([]));
  }, []);
  return (
    <div className="bg-glass p-4 shadow-neon mt-8">
      <h2 className="text-neon text-lg font-bold mb-2">Leaderboard</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="text-sm">
            <th className="text-neon">Symbol</th>
            <th className="text-neon">% Burned</th>
            <th className="text-neon">Total Burned</th>
            <th className="text-neon">Current Supply</th>
          </tr>
        </thead>
        <tbody>
          {tokens.length === 0 && (
            <tr><td className="text-gray-400 text-sm" colSpan={4}>No tokens yet.</td></tr>
          )}
          {tokens.map((t) => (
            <tr key={t.mint} className="text-sm border-t border-gray-800">
              <td>{t.symbol || '—'} <span className="text-gray-500">({t.mint.slice(0,4)}...)</span></td>
              <td>{t.percent_burned.toFixed(4)}%</td>
              <td>{t.total_burned}</td>
              <td>{t.current_supply ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
