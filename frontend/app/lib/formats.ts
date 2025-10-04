// Formatting helpers
export function truncateSig(sig: string) {
  return sig.slice(0, 6) + '...' + sig.slice(-6);
}

export function formatUsd(val?: number) {
  return val ? `$${val.toLocaleString(undefined, { maximumFractionDigits: 2 })}` : '--';
}

export function timeAgo(date: string) {
  const d = new Date(date);
  const now = Date.now();
  const diff = Math.floor((now - d.getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString();
}
