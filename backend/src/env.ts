import dotenv from 'dotenv';
dotenv.config();

export const {
  HELIUS_API_KEY,
  HELIUS_WEBHOOK_SECRET,
  SUPABASE_URL,
  SUPABASE_SERVICE_KEY,
  BIRDEYE_API_KEY,
  BURN_WALLET,
  PORT,
  NEXT_PUBLIC_RPC_URL,
  NEXT_PUBLIC_API_BASE,
} = process.env;
