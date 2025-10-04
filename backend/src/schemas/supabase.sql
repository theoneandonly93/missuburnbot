-- Extensions
create extension if not exists pgcrypto;

-- Individual burns
create table if not exists burns (
  id uuid primary key default gen_random_uuid(),
  mint text not null,
  symbol text,
  amount numeric not null,
  usd_value numeric,
  burner text not null,
  tx_signature text unique not null,
  slot bigint,
  timestamp timestamptz default now()
);

-- Aggregated per token
create table if not exists token_stats (
  mint text primary key,
  symbol text,
  total_burned numeric default 0 not null,
  current_supply numeric,
  percent_burned numeric generated always as (
    case
      when (coalesce(total_burned,0) + coalesce(current_supply,0)) > 0
        then (total_burned / (total_burned + current_supply) * 100)
      else 0
    end
  ) stored,
  updated_at timestamptz default now()
);

create index if not exists burns_mint_idx on burns(mint);
create index if not exists burns_time_idx on burns(timestamp desc);
