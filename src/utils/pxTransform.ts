import Taro from '@tarojs/taro';

// icon默认大小
export const iconFize = Number(Taro.pxTransform(40));

// 转换为number类型
export const pxTransformNumber = (num: number) => {
  return Number(Taro.pxTransform(num));
};
