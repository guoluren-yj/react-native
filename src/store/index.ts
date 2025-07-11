import { configureStore } from '@reduxjs/toolkit';

import LocaleReducer, { LocaleState } from './reducer/locale.ts';
import UserReducer, { UserState } from './reducer/user.ts';

export interface IStore {
  user: UserState;
  locale: LocaleState;
}

export const store = configureStore({
  reducer: {
    user: UserReducer, // 全局用户信息
    locale: LocaleReducer // 多语言
  }
});
