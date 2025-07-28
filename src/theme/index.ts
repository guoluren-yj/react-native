import { colorVariable } from '../styles/variable';
import { antdDefaultTheme } from './antd';
import { taroAppTheme } from './taro';

/** 合并主题 */
export const mergeTheme = {
  ...antdDefaultTheme,
  ...taroAppTheme,
  ...colorVariable
};
