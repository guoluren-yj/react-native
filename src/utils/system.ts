import { getLocales } from 'react-native-localize';

/**
 * 获取当前系统语言
 * @returns
 */
export const getSystemLanguage = (): string => {
  const locales = getLocales() || {};
  return locales ? locales[0].languageCode : '';
};
