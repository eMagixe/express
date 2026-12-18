import { d as defineEventHandler } from '../../../nitro/nitro.mjs';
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

const all_get = defineEventHandler(async (event) => {
  const directions = [
    {
      name: "\u041A\u0443\u043C\u0435\u0440\u0442\u0430\u0443 - \u0423\u0444\u0430",
      description: "\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0430\u043A\u0441\u0438 \u0438\u0437 \u041A\u0443\u043C\u0435\u0440\u0442\u0430\u0443 \u0432 \u0423\u0444\u0443 - \u041A\u0440\u0443\u0433\u043B\u043E\u0441\u0443\u0442\u043E\u0447\u043D\u043E \u0438 \u043A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u043E.",
      time: "3 \u0447\u0430\u0441\u0430",
      price: 1500,
      distance: 240,
      slug: "kumertau-ufa",
      features: []
    },
    {
      name: "\u041C\u0435\u043B\u0435\u0443\u0437 - \u0423\u0444\u0430",
      description: "\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0430\u043A\u0441\u0438 \u0438\u0437 \u041C\u0435\u043B\u0435\u0443\u0437\u0430 \u0432 \u0423\u0444\u0443 - \u041A\u0440\u0443\u0433\u043B\u043E\u0441\u0443\u0442\u043E\u0447\u043D\u043E \u0438 \u043A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u043E.",
      time: "2 \u0447\u0430\u0441\u0430 45 \u043C\u0438\u043D",
      price: 1500,
      distance: 212,
      slug: "meleuz-ufa",
      features: []
    },
    {
      name: "\u0421\u0430\u043B\u0430\u0432\u0430\u0442 - \u0423\u0444\u0430",
      description: "\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0430\u043A\u0441\u0438 \u0438\u0437 \u0421\u0430\u043B\u0430\u0432\u0430\u0442\u0430 \u0432 \u0423\u0444\u0443 - \u041A\u0440\u0443\u0433\u043B\u043E\u0441\u0443\u0442\u043E\u0447\u043D\u043E \u0438 \u043A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u043E.",
      time: "2 \u0447\u0430\u0441\u0430",
      price: 1300,
      distance: 163,
      slug: "salavat-ufa",
      features: []
    }
  ];
  return directions;
});

export { all_get as default };
