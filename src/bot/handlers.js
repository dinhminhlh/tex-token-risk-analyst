
import { scanToken } from '../core/risk/index.js';

export function registerHandlers(bot, { log }) {
  bot.start(ctx => ctx.reply('👋 Paste a Cardano policy/asset ID with /scan <id>'));
  bot.help(ctx => ctx.reply('Commands: /scan <id>, /score <id>, /holders <id>, /liquidity <id>'));

  bot.command('scan', async (ctx) => {
    const id = (ctx.message.text.split(' ')[1] || '').trim();
    if (!id) return ctx.reply('Usage: /scan <policy_or_asset_id>');
    try {
      const report = await scanToken(id);
      const msg = [
        `🔎 Token Report`,
        `• Supply: ${report.supply?.total ?? 'NA'}`,
        `• Policy: ${report.policy?.locked ? 'Locked' : 'Unlocked'}`,
        `• Holders: ${report.holders?.count ?? 'NA'} (Top1 ${report.holders?.top1Pct ?? 'NA'}%)`,
        `• Liquidity: ${report.liquidity?.summary ?? 'NA'}`,
        `• Risk: ${report.risk?.label ?? 'NA'} (${report.risk?.score ?? '-'} / 100)`
      ].join('\n');
      return ctx.reply(msg);
    } catch (e) {
      log.error(e, 'scan error');
      return ctx.reply('⚠️ Failed to scan token. Try again later.');
    }
  });

  bot.command('score', ctx => ctx.reply('Coming soon: risk-only summary.'));
  bot.command('holders', ctx => ctx.reply('Coming soon: holder distribution.'));
  bot.command('liquidity', ctx => ctx.reply('Coming soon: basic liquidity.'));
}
