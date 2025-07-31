/* eslint import/no-named-as-default-member: "off" */
import i18n, { changeLanguage } from 'i18next';
import type { ModuleType } from 'i18next';
import { initReactI18next } from 'react-i18next';

import enUS from '@/locales/en-US.ts';
import zhCN from '@/locales/zh-CN.ts';
import { store } from '@/store';
import { StorageKeys, getStorage, setStorage } from '@/utils/storage';
import { getSystemLanguage } from '@/utils/system';

/** 当前语言 */
let currentLang = '';

enum LangEnum {
  EN = 'en',
  ZH = 'zh',
  LOCALE = 'locale'
}

const languageDetector = {
  type: 'languageDetector' as ModuleType,
  async: true,
  detect: (callback: any) => {
    // 持久化当前选择
    getStorage(StorageKeys.Lang, (value) => {
      if (value.lang === LangEnum.LOCALE) {
        callback(getSystemLanguage());
      } else {
        callback(value.lang);
      }
    });
  }
};

/** 初始化i18next配置 */

export const initI18N = () => {
  i18n
    .use(languageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: 'zh', // 切换语言失败时的使用的语言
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

/** 初始化语言 */
export const initLanguage = async () => {
  try {
    const lang = await getStorage(StorageKeys.Lang);
    if (lang) {
      currentLang = lang;
    } else {
      currentLang = getSystemLanguage();
      setCurrentLang(currentLang);
    }
  } catch (error) {
    console.info('获取本地语言失败 ====>', error);
    currentLang = getSystemLanguage();
    setCurrentLang(currentLang);
  }
};

/** 设置当前语言 */
export const setCurrentLang = (lang: string) => {
  currentLang = lang;
  setStorage(StorageKeys.Lang, { lang: lang });
};

/** 获取当前语言 */
export const getCurrentLang = () => {
  return currentLang || '';
};

/**
 * 切换语言
 * @param lang
 */
export const onChangeLanguage = async (lang?: ToUnion<typeof LangEnum>) => {
  // 切换语言
  await changeLanguage(lang === LangEnum.LOCALE ? getSystemLanguage() : lang);
  currentLang = lang || '';
  // 持久化当前选择
  setStorage(StorageKeys.Lang, { lang: lang });
};

export default i18n;
