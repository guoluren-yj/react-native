import 'i18next';

import app from './zh-CN/app';
import client from './zh-CN/client';
import clue from './zh-CN/clue';
import common from './zh-CN/common';
import commonPage from './zh-CN/commonPage';
import components from './zh-CN/components';
import home from './zh-CN/home';
import information from './zh-CN/information';
import login from './zh-CN/login';
import user from './zh-CN/user';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: typeof common;
      client: typeof client;
      clue: typeof clue;
      home: typeof home;
      login: typeof login;
      user: typeof user;
      app: typeof app;
      information: typeof information;
      components: typeof components;
      commonPage: typeof commonPage;
    };
  }
}
