import { d as defineEventHandler, r as readBody, u as useRuntimeConfig } from '../../../nitro/nitro.mjs';
import { Bot } from 'grammy';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '@iconify/utils';
import 'consola';

const bot = new Bot(useRuntimeConfig().botToken);
const send_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  try {
    await bot.api.sendMessage("-1003845009692", `URL: ${body.route}, \u0417\u0430\u044F\u0432\u043A\u0430 #${body.orderUid}, \u0414\u0430\u0442\u0430: ${body.date}. \u041D\u0430 \u043D\u043E\u043C\u0435\u0440: ${body.phone}`);
  } catch (error) {
    console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435:", error);
  }
});

export { send_post as default };
