"use client";
import { useState } from 'react';
import { useConnection } from '@solana/wallet-adapter-react';
import { useWallet } from '@solana/wallet-adapter-react';
import { PublicKey, Transaction } from '@solana/web3.js';
import {
  getAssociatedTokenAddress,
  getMint,
  createBurnCheckedInstruction,
  TOKEN_PROGRAM_ID,
  TOKEN_2022_PROGRAM_ID,
} from '@solana/spl-token';

export default function BurnForm() {
  const [mintStr, setMintStr] = useState('');
  const [amountStr, setAmountStr] = useState('');
  const [txSig, setTxSig] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();

  async function detectProgramId(mint: PublicKey) {
    try {
      await getMint(connection, mint, 'confirmed', TOKEN_2022_PROGRAM_ID);
      return TOKEN_2022_PROGRAM_ID;
    } catch {
      return TOKEN_PROGRAM_ID;
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!publicKey) return alert('Connect wallet first.');
    try {
      setBusy(true);
      setTxSig(null);
      const mint = new PublicKey(mintStr.trim());
      const programId = await detectProgramId(mint);
      const mintInfo = await getMint(connection, mint, 'confirmed', programId);
      const decimals = mintInfo.decimals;
      const owner = publicKey;
      const ata = await getAssociatedTokenAddress(mint, owner, false, programId);
      const amountUi = Number(amountStr);
      if (!Number.isFinite(amountUi) || amountUi <= 0) throw new Error('Invalid amount');
      const amount = BigInt(Math.round(amountUi * 10 ** decimals));

      const tx = new Transaction();
      tx.add(
        createBurnCheckedInstruction(ata, mint, owner, amount, decimals, [], programId)
      );

      const sig = await sendTransaction(tx, connection, { skipPreflight: false });
      setTxSig(sig);
    } catch (e: any) {
      alert(e.message || String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bg-glass p-4 shadow-neon">
      <h2 className="text-neon text-lg font-bold mb-2">Burn SPL Tokens</h2>
      <form onSubmit={onSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="Mint address"
          value={mintStr}
          onChange={(e) => setMintStr(e.target.value)}
          className="w-full p-2 rounded bg-black text-white"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amountStr}
          onChange={(e) => setAmountStr(e.target.value)}
          className="w-full p-2 rounded bg-black text-white"
        />
        <button disabled={busy} type="submit" className="bg-neon text-black px-4 py-2 rounded font-bold disabled:opacity-60">
          {busy ? 'Burning…' : 'Burn'}
        </button>
      </form>
      <p className="text-xs mt-2">Burning is irreversible. No refunds.</p>
      {txSig && (
        <a
          className="text-neon text-xs underline mt-2 inline-block"
          href={`https://solscan.io/tx/${txSig}`}
          target="_blank"
          rel="noreferrer"
        >
          View on explorer
        </a>
      )}
    </div>
  );
}
