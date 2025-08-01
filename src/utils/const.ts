import Taro from '@tarojs/taro';

import { mergeTheme } from '@/theme/index';

/** icon默认大小 */
export const iconSize = Number(Taro.pxTransform(40));

export const linearGradientProps = {
  colors: [mergeTheme.brand_primary, 'transparent'],
  locations: [0, 1]
};

export const linearGradientShadowProps = {
  colors: ['rgba(0,0,0,0.01)', 'rgba(0,0,0,0.01)'],
  locations: [0.2, 0.2],
  padding: 3
};

export const shadowOptProps = {
  width: 300,
  height: 300,
  color: '#000',
  border: 2,
  radius: 3,
  opacity: 0.2,
  x: 0,
  y: 3,
  style: { marginVertical: 5 }
};
