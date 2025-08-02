import { colorVariable } from '../styles/variable';
import { antdDefaultTheme } from './antd';
import { baseTheme } from './base';
import { taroAppTheme } from './taro';

/** 合并主题 */
const mergeTheme: any = {
  ...antdDefaultTheme,
  ...taroAppTheme,
  ...colorVariable,
  ...baseTheme
};

export const setMergeTheme = (theme: any) => {
  Object.keys(theme).forEach((item) => {
    mergeTheme[item] = theme[item];
  });
};

export { mergeTheme };
