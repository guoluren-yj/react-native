/* eslint import/no-named-as-default-member: "off" */
import i18n, { changeLanguage } from 'i18next';
import type { ModuleType } from 'i18next';
import HttpBackend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

// import enUS from '@/locales/en-US.ts';
// import idID from '@/locales/id-ID.ts';
// import jaJP from '@/locales/ja-JP.ts';
// import zhCN from '@/locales/zh-CN.ts';
import { store } from '@/store';
import { setLanguage } from '@/store/reducer/locale';
import { StorageKeys, getStorage, setStorage } from '@/utils/storage';
import { getSystemLanguage } from '@/utils/system';

export enum LangEnum {
  'en_US' = 'en-US',
  'zh_CN' = 'zh-CN',
  'id_ID' = 'id-ID',
  'ja_JP' = 'ja-JP',
  LOCALE = 'locale'
}

/** 当前语言 */
let currentLang: any = LangEnum.zh_CN;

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
  return getSystemLanguage() || '';
};

/** 自动检测用户语言插件 */
const languageDetector = {
  type: 'languageDetector' as ModuleType,
  async: true,
  detect: async (callback: any) => {
    const res = await getCurrentLangAsync();
    store.dispatch(setLanguage(res));
    const newLang = res || LangEnum.zh_CN;
    setCurrentLang(newLang as LangEnum);
    callback(newLang);
  }
};

/** 初始化i18next配置 */
export const initI18N = () => {
  i18n
    .use(HttpBackend)
    .use(languageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: LangEnum.zh_CN, // 切换语言失败时的使用的语言
      load: 'currentOnly', // 只加载当前语言
      ns: ['app', 'common', 'client', 'clue', 'home', 'login', 'user', 'information', 'components', 'commonPage'], // 命名空间
      // debug: __DEV__, // 开发环境开启调试   污染控制台，暂不启用
      // 资源文件
      // resources: {
      //   [LangEnum.en_US]: enUS,
      //   [LangEnum.zh_CN]: zhCN,
      //   [LangEnum.id_ID]: idID,
      //   [LangEnum.ja_JP]: jaJP
      // },
      backend: {
        // CDN 地址模板
        // https://microseer.oss-cn-hangzhou.aliyuncs.com/plugin/locales/zh/translation.json
        loadPath: `http://microseer.oss-cn-hangzhou.aliyuncs.com/plugin/locales/{{lng}}/{{ns}}.json?t=${new Date().getTime()}`,
        cache: false // 禁用缓存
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
