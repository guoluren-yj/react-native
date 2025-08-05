import enUS from '@ant-design/react-native/lib/locale-provider/en_US';
import zhCN from '@ant-design/react-native/lib/locale-provider/zh_CN';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const langMap: any = {
  'zh-CN': zhCN,
  'en-US': enUS
};

type LocaleState = {
  language: any;
};

export const localeSlice = createSlice({
  name: 'locale',
  initialState: {
    language: zhCN
  } as LocaleState,
  reducers: {
    setLanguage: (state, action: PayloadAction<any>) => {
      state.language = langMap[action.payload] || zhCN;
    }
  }
});

export const { setLanguage } = localeSlice.actions;

export default localeSlice.reducer;
