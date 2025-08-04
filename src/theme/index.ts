import { colorVariable } from '../styles/variable';
import { antdDefaultTheme } from './antd';
import { baseTheme } from './base';
import { taroAppTheme } from './taro';

type MergeTheme = typeof antdDefaultTheme & typeof baseTheme & typeof taroAppTheme;

/** 合并主题 */
const mergeTheme: MergeTheme = {
  ...antdDefaultTheme,
  ...taroAppTheme,
  ...colorVariable,
  ...baseTheme
};

export const setMergeTheme = (theme: MergeTheme) => {
  (Object.keys(theme) as (keyof MergeTheme)[]).forEach((item) => {
    mergeTheme[item] = theme[item];
  });
};

export { mergeTheme };
