import { Hono } from "hono";
import { Bot, type Context, webhookCallback } from "grammy";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.post("/telegram/webhook", (c) => {
  const bot = new Bot(c.env.BOT_TOKEN, { botInfo: JSON.parse(c.env.BOT_INFO) });

  bot.command("start", async (ctx: Context) => {
    await ctx.reply("Hello, world!");
  });

  return webhookCallback(bot, "cloudflare-mod")(c.req.raw);
});

export default app;