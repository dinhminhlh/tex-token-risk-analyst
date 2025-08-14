
import 'dotenv/config';
import { Telegraf } from 'telegraf';
import { createLogger } from './observability/logger.js';
import { registerHandlers } from './bot/handlers.js';

const log = createLogger();
const { TELEGRAM_BOT_TOKEN } = process.env;
if (!TELEGRAM_BOT_TOKEN) {
  log.warn('Missing TELEGRAM_BOT_TOKEN in .env — cannot start bot. Use `npm run demo` for CLI demo.');
  process.exit(0);
}

const bot = new Telegraf(TELEGRAM_BOT_TOKEN);
registerHandlers(bot, { log });
bot.launch().then(() => log.info('Bot started ✅'));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
