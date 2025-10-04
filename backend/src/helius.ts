// Types and helpers for Helius webhook (loose typing for compatibility)
export type HeliusWebhookPayload = any;

import { TOKEN_PROGRAM_ID, TOKEN_2022_PROGRAM_ID } from '@solana/spl-token';

function programIdToString(pid: any): string {
  if (!pid) return '';
  if (typeof pid === 'string') return pid;
  if (typeof pid === 'object' && 'toString' in pid) return String(pid);
  if (typeof pid === 'object' && 'toBase58' in pid) return (pid as any).toBase58();
  return '';
}

export function isBurnInstruction(ix: any) {
  const pid = programIdToString(ix?.programId);
  const isTokenProgram = pid === TOKEN_PROGRAM_ID.toBase58() || pid === TOKEN_2022_PROGRAM_ID.toBase58();
  const type = ix?.parsed?.type || ix?.type || ix?.instructionType;
  return isTokenProgram && String(type).toLowerCase() === 'burn';
}
