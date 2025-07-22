import { configureStore } from '@reduxjs/toolkit';

import AreaReducer from './reducer/area';
import DictReducer from './reducer/dict';
import LocaleReducer from './reducer/locale';
import ModalReducer from './reducer/modal-popup';
import UserReducer from './reducer/user';

export const store = configureStore({
  reducer: {
    user: UserReducer, // 全局用户信息
    locale: LocaleReducer, // 多语言
    modalState: ModalReducer,
    dict: DictReducer, // 字典
    area: AreaReducer // 地区
  }
});

/** 仓库全量类型 */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
