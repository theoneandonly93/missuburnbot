import { Connection, PublicKey } from '@solana/web3.js';
import { getMint, TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from '@solana/spl-token';

export async function getMintProgramId(connection: Connection, mint: PublicKey) {
  try {
    await getMint(connection, mint, 'confirmed', TOKEN_2022_PROGRAM_ID);
    return TOKEN_2022_PROGRAM_ID;
  } catch {
    return TOKEN_PROGRAM_ID;
  }
}

export async function getCurrentSupply(connection: Connection, mint: PublicKey) {
  const programId = await getMintProgramId(connection, mint);
  const mintInfo = await getMint(connection, mint, 'confirmed', programId);
  const decimals = mintInfo.decimals;
  const supply = Number(mintInfo.supply) / 10 ** decimals;
  return { supply, decimals, programId };
}
