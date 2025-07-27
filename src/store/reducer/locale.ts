import enUS from '@ant-design/react-native/lib/locale-provider/en_US';
import zhCN from '@ant-design/react-native/lib/locale-provider/zh_CN';
import { createSlice } from '@reduxjs/toolkit';

type LocaleState = {
  language: any;
};

export const localeSlice = createSlice({
  name: 'locale',
  initialState: {
    language: zhCN
  } as LocaleState,
  reducers: {}
});

export const {} = localeSlice.actions;

export default localeSlice.reducer;
