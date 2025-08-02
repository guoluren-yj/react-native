import Taro from '@tarojs/taro';

/** icon默认大小 */
export const iconSize = Number(Taro.pxTransform(40));

export const linearGradientShadowProps = {
  colors: ['rgba(0,0,0,0.01)', 'rgba(0,0,0,0.01)'],
  locations: [0.2, 0.2],
  padding: 3
};
