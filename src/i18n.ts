import i18next, { ModuleType } from "i18next";
import { initReactI18next } from "react-i18next";
import * as RNLocalize from "react-native-localize";
import storage from "../utils/storage/index";
import Taro from "@tarojs/taro";

export const lngKey: any = "lng";

/**
 * 获取当前系统语言
 * @returns
 */
export const getSystemLanguage = (): string => {
  const locales = RNLocalize?.getLocales() || {};
  return locales ? locales[0].languageCode : "";
};

const languageDetector = {
  type: "languageDetector" as ModuleType,
  async: true,
  detect: function (callback: any) {
    // 持久化当前选择
    storage.get(
      lngKey,
      (lng: { data: string; errMsg: string; getStorage: string }) => {
        // 获取上次选择的语言
        // 如果是跟随本地，则获取系统语言
        console.log("默认语种", lng.data, getSystemLanguage());
        if (lng.data === "locale") {
          callback(getSystemLanguage());
        } else {
          callback(lng.data);
        }
      }
    );
    // // 获取上次选择的语言
    // // 如果是跟随本地，则获取系统语言
    // if (lng === "locale") {
    //   callback(getSystemLanguage());
    // } else {
    //   callback(lngKey);
    // }
  },
};

// 初始化i18next配置
i18next
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "zh", // 切换语言失败时的使用的语言
    // debug: __DEV__, // 开发环境开启调试   污染控制台，暂不启用
    // 资源文件
    resources: {
      en: {
        translation: require("../utils/locales/en-US.json"),
      },
      zh: {
        translation: require("../utils/locales/zh-CN.json"),
      },
    },
    react: {
      useSuspense: false,
    },
  });
/**
 * 切换语言
 * @param lng
 */
export const changeLanguage = async (lng?: "en" | "zh" | "locale") => {
  // 切换语言
  await i18next.changeLanguage(lng === "locale" ? getSystemLanguage() : lng);
  // 持久化当前选择
  storage.set(lngKey, lng);
};

export default i18next;
