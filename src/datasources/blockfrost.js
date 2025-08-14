
import axios from 'axios';

const { BLOCKFROST_PROJECT_ID } = process.env;
const api = axios.create({
  baseURL: 'https://cardano-mainnet.blockfrost.io/api/v0',
  headers: BLOCKFROST_PROJECT_ID ? { project_id: BLOCKFROST_PROJECT_ID } : {}
});

// Demo-friendly: returns mock data if no API key is provided.
export async function getTokenInfo(id) {
  if (!BLOCKFROST_PROJECT_ID) {
    return {
      supplyTotal: 1000000,
      policyLocked: false,
      holderCount: 253,
      top1Pct: 42.1,
      liquidityUsd: 8000,
      liquiditySummary: 'LP small on DEX (est. $8,000)'
    };
  }
  // TODO: Implement real fetches via Blockfrost/Koios/db-sync + DEX.
  return {
    supplyTotal: 1000000,
    policyLocked: true,
    holderCount: 940,
    top1Pct: 18.9,
    liquidityUsd: 65000,
    liquiditySummary: 'LP on Minswap est. $65k'
  };
}
