"use client";
import * as React from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';

export default function WalletConnect() {
  const { wallets } = useWallet();
  const names = wallets.map((w) => w.adapter.name);
  const dopelDetected = names.some((n) => n.toLowerCase().includes('dopel'));
  return (
    <div className="bg-glass p-4 shadow-neon">
      <h2 className="text-neon text-lg font-bold mb-2">Wallet Connect</h2>
      <WalletMultiButton className="!bg-neon !text-black !font-bold" />
      <div className="text-xs text-gray-300 mt-2">
        Detected: {names.join(', ') || 'None yet'}
      </div>
      {!dopelDetected && (
        <div className="text-xs text-gray-400 mt-1">
          Tip: Dopel Wallet supported via Wallet Standard if installed.
        </div>
      )}
    </div>
  );
}
