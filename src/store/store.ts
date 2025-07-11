import { configureStore } from '@reduxjs/toolkit';

import appReducer, { AppState } from './reducer/app-reducer.ts';

export interface IStore {
  app: AppState;
}

export const store = configureStore({
  reducer: {
    app: appReducer // 合并多个 Reducer
  }
});
