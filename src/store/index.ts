import { configureStore } from '@reduxjs/toolkit';

import dictReducer from './reducer/dict';
import homeReducer from './reducer/home';
import localeSlice from './reducer/locale';
import userReducer from './reducer/user';

export const store = configureStore({
  reducer: {
    user: userReducer, // 全局用户信息
    locale: localeSlice, // 多语言
    dict: dictReducer, // 字典
    home: homeReducer // 首页
  }
});

/** 仓库全量类型 */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
