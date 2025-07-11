import enUS from '@ant-design/react-native/lib/locale-provider/en_US';
import zhCN from '@ant-design/react-native/lib/locale-provider/zh_CN';
import { createSlice } from '@reduxjs/toolkit';

export interface LocaleState {
  language: any;
}

export const LocaleSlice = createSlice({
  name: 'locale',
  initialState: {
    language: zhCN
  } as LocaleState,
  reducers: {}
});

export const {} = LocaleSlice.actions;

export default LocaleSlice.reducer;
