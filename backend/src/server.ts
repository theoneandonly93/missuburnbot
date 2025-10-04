import express from 'express';
import cors from 'cors';
import burnsRouter from './routes/burns';
import tokensRouter from './routes/tokens';
import { HELIUS_WEBHOOK_SECRET, PORT, NEXT_PUBLIC_RPC_URL } from './env';
import { supabase } from './db';
import { getUsdPrice } from './price';
import { isBurnInstruction } from './helius';
import { Connection, PublicKey } from '@solana/web3.js';
import { getCurrentSupply } from './supply';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req: any, res: any) => {
  res.json({ status: 'ok' });
});

app.use('/api/burns', burnsRouter);
app.use('/api/tokens', tokensRouter);

app.post('/api/helius', async (req: any, res: any) => {
  const secretHeader = req.headers['x-webhook-secret'] || req.headers['X-Webhook-Secret'];
  if (HELIUS_WEBHOOK_SECRET && secretHeader !== HELIUS_WEBHOOK_SECRET) {
    return res.status(401).json({ error: 'Invalid webhook secret' });
  }
  const payload = req.body || {};
  // Parse burn instructions
  const burns = [];
  const connection = new Connection(NEXT_PUBLIC_RPC_URL || 'https://api.mainnet-beta.solana.com');
  const txns: any[] = payload.transactions || payload || [];
  for (const txn of txns) {
    const sig = txn?.signature || txn?.tx_signature || txn?.transaction?.signature;
    const slot = txn?.slot || txn?.meta?.slot;
    const timestamp = txn?.timestamp || (txn?.blockTime ? new Date(txn.blockTime * 1000).toISOString() : undefined);
    const allIxs = [
      ...(txn?.instructions || []),
      ...(txn?.innerInstructions?.flatMap((ii: any) => ii.instructions) || []),
      ...(txn?.transaction?.message?.instructions || []),
    ];
    for (const ix of allIxs) {
      if (!isBurnInstruction(ix)) continue;
      const parsed = ix?.parsed || {};
      const mintStr = parsed?.info?.mint || parsed?.mint || ix?.mint;
      const owner = parsed?.info?.owner || parsed?.owner || parsed?.authority || txn?.signers?.[0];
      const amountRaw = parsed?.info?.amount || parsed?.amount || parsed?.info?.tokenAmount || 0;
      const mint = String(mintStr);
      const amount = Number(amountRaw);
      const tx_signature = String(sig || txn?.signature || txn?.txHash || '');
      const usd_value = await getUsdPrice(mint);

      if (!mint || !amount || !owner || !tx_signature) continue;

      await supabase.from('burns').upsert({
        mint,
        amount,
        burner: String(owner),
        tx_signature,
        slot,
        timestamp,
        usd_value,
      });

      const { data: burnsAgg } = await supabase
        .from('burns')
        .select('amount')
        .eq('mint', mint);
      const total_burned = (burnsAgg || []).reduce((sum: number, b: any) => sum + Number(b.amount), 0);

      let current_supply: number | null = null;
      try {
        const { supply } = await getCurrentSupply(connection, new PublicKey(mint));
        current_supply = supply;
      } catch {}

      await supabase.from('token_stats').upsert({
        mint,
        total_burned,
        current_supply,
        updated_at: new Date().toISOString(),
      });

      burns.push({ mint, amount, owner, tx_signature, slot, timestamp, usd_value });
    }
  }
  res.json({ ok: true, burns });
});

app.listen(Number(PORT) || 5000, () => {
  console.log(`MISSU Burn Bot backend running on port ${PORT || 5000}`);
});
