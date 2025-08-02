import 'i18next';

import app from './zh-CN/app';
import client from './zh-CN/client';
import clue from './zh-CN/clue';
import common from './zh-CN/common';
import components from './zh-CN/components';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: typeof common;
      clue: typeof clue;
      client: typeof client;
      app: typeof app;
      components: typeof components;
    };
  }
}
