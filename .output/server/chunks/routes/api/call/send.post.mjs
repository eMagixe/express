import { d as defineEventHandler, r as readBody, u as useRuntimeConfig } from '../../../nitro/nitro.mjs';
import nodemailer from 'nodemailer';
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
  const transporter = nodemailer.createTransport({
    host: "smtp.yandex.ru",
    port: 465,
    secure: true,
    auth: {
      user: useRuntimeConfig().yuser,
      pass: useRuntimeConfig().ypass
    }
  });
  const mailOptions = {
    from: `"taxi-express.su" <${useRuntimeConfig().yuser}>`,
    to: `${useRuntimeConfig().yuser}`,
    subject: "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430.",
    html: `
			<b>\u0417\u0430\u044F\u0432\u043A\u0430 #${body.orderUid}</b><br>
			<p>\u041D\u0430 \u043D\u043E\u043C\u0435\u0440: ${body.phone}</p>
			<a href="${body.route}">Url: ${body.route}</a>
			<p>\u0414\u0430\u0442\u0430: ${body.date}</p>
			`
  };
  try {
    const info = await transporter.sendMail(mailOptions);
    return {
      message: "\u041F\u0438\u0441\u044C\u043C\u043E \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E:" + info.messageId
    };
  } catch (error) {
    return {
      message: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435:" + error
    };
  }
});

export { send_post as default };
