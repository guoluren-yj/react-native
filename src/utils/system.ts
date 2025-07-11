import * as RNLocalize from 'react-native-localize';

/**
 * 获取当前系统语言
 * @returns
 */
export const getSystemLanguage = (): string => {
  const locales = RNLocalize?.getLocales() || {};
  return locales ? locales[0].languageCode : '';
};
