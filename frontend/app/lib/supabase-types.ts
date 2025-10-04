// Types for Supabase tables
export type Burn = {
  id: string;
  mint: string;
  symbol?: string;
  amount: number;
  usd_value?: number;
  burner: string;
  tx_signature: string;
  slot?: number;
  timestamp: string;
};

export type TokenStat = {
  mint: string;
  symbol?: string;
  total_burned: number;
  current_supply: number;
  percent_burned: number;
  updated_at: string;
};
