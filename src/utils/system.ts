import { getLocales } from 'react-native-localize';

/**
 * 获取当前系统语言
 * @returns
 */
export const getSystemLanguage = () => {
  const locales = getLocales() || {};
  return locales?.[0]?.languageCode ?? '';
};
