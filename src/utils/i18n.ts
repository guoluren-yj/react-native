/* eslint import/no-named-as-default-member: "off" */
import i18n, { changeLanguage } from 'i18next';
import type { ModuleType } from 'i18next';
import { initReactI18next } from 'react-i18next';

import enUS from '@/locales/en-US.ts';
import zhCN from '@/locales/zh-CN.ts';
import { StorageKeys, getStorage, setStorage } from '@/utils/storage';
import { getSystemLanguage } from '@/utils/system';

export enum LangEnum {
  EN = 'en',
  ZH = 'zh',
  LOCALE = 'locale'
}

/** 当前语言 */
let currentLang: any = LangEnum.ZH;

/** 设置当前语言 */
export const setCurrentLang = (lang: ToUnion<typeof LangEnum>) => {
  currentLang = lang;
  setStorage(StorageKeys.Lang, { lang: lang });
};

/** 获取当前语言 */
export const getCurrentLang = () => {
  return currentLang || '';
};

/** 获取当前语言异步（可获取本地缓存） */
export const getCurrentLangAsync = async () => {
  const localLang = await getStorage(StorageKeys.Lang);
  if (localLang.lang) {
    return localLang.lang || '';
  } else {
    return getSystemLanguage() || '';
  }
};

/** 自动检测用户语言插件 */
const languageDetector = {
  type: 'languageDetector' as ModuleType,
  async: true,
  detect: async (callback: any) => {
    const res = await getCurrentLangAsync();
    const newLang = res || LangEnum.ZH;
    setCurrentLang(newLang);
    callback(newLang);
  }
};

/** 初始化i18next配置 */
export const initI18N = () => {
  i18n
    .use(languageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: LangEnum.ZH, // 切换语言失败时的使用的语言
      // debug: __DEV__, // 开发环境开启调试   污染控制台，暂不启用
      // 资源文件
      resources: {
        en: {
          translation: enUS
        },
        zh: {
          translation: zhCN
        }
      },
      react: {
        useSuspense: false
      }
    });
};

/**
 * 切换语言
 * @param lang
 */
export const onChangeLanguage = async (lang: ToUnion<typeof LangEnum>) => {
  // 切换语言
  await changeLanguage(lang);
  setCurrentLang(lang);
};

export default i18n;
