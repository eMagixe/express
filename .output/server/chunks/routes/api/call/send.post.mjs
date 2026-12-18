import { d as defineEventHandler, r as readBody, u as useRuntimeConfig } from '../../../nitro/nitro.mjs';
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

const send_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  try {
    return $fetch(`https://api.telegram.org/bot${useRuntimeConfig().botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: {
        chat_id: "-1003845009692",
        text: `URL: ${body.route}, \u0417\u0430\u044F\u0432\u043A\u0430 #${body.orderUid}, \u0414\u0430\u0442\u0430: ${body.date}. \u041D\u0430 \u043D\u043E\u043C\u0435\u0440: ${body.phone}`,
        parse_mode: "html"
      }
    }).then((data) => {
      return data;
    }).catch((error) => {
      return {
        error
      };
    });
  } catch (error) {
    return {
      error
    };
  }
});

export { send_post as default };
