
import { getTokenInfo } from '../../datasources/blockfrost.js';

export async function scanToken(id) {
  const data = await getTokenInfo(id);
  const score = scoreRisk(data);
  return {
    supply: { total: data.supplyTotal },
    policy: { locked: data.policyLocked },
    holders: { count: data.holderCount, top1Pct: data.top1Pct },
    liquidity: { summary: data.liquiditySummary },
    risk: score
  };
}

function scoreRisk(d) {
  // Simple, demo-only scoring
  let s = 0;
  if (!d.policyLocked) s += 40;
  if ((d.top1Pct || 0) > 40) s += 30;
  if ((d.liquidityUsd || 0) < 10000) s += 20;
  const score = Math.min(100, s);
  const label = score >= 70 ? 'High' : score >= 40 ? 'Medium' : 'Low';
  return { score, label, factors: ['policyLocked','top1Pct','liquidityUsd'] };
}
