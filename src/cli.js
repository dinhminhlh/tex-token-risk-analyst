
import { scanToken } from './core/risk/index.js';

const id = process.argv[2] || 'demo';
const pretty = (v) => (v === undefined || v === null) ? 'NA' : v;

const run = async () => {
  const report = await scanToken(id);
  const msg = [
    `Token Report`,
    `• Supply: ${pretty(report.supply?.total)}`,
    `• Policy: ${report.policy?.locked ? 'Locked' : 'Unlocked'}`,
    `• Holders: ${pretty(report.holders?.count)} (Top1 ${pretty(report.holders?.top1Pct)}%)`,
    `• Liquidity: ${pretty(report.liquidity?.summary)}`,
    `• Risk: ${report.risk?.label ?? 'NA'} (score ${report.risk?.score ?? '-'} / 100)`
  ].join('\n');
  console.log(msg);
};

run().catch(e => {
  console.error('Demo error:', e);
  process.exit(1);
});
