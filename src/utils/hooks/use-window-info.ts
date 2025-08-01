import Taro from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { pxTransformNumber } from '@/utils/tools';

type WindowInfo = {
  /** 状态栏高度 */
  statusBarHeight: number;
  /** 窗口高度 */
  windowHeight: number;
  /** 底部安全高度 */
  safeBottom: number;
};

const useWindowInfo = () => {
  const insets = useSafeAreaInsets();

  const [windowInfo, setWindowInfo] = useState<WindowInfo>({
    statusBarHeight: 0,
    windowHeight: 0,
    safeBottom: 0
  });

  useEffect(() => {
    const res = Taro.getSystemInfoSync();
    setWindowInfo({
      // 状态栏高度
      statusBarHeight: res.platform === 'ios' ? (res.statusBarHeight ?? 0) : 0,
      windowHeight: res.windowHeight ?? 0,
      safeBottom: insets.bottom || pxTransformNumber(40)
    });
  }, []);

  return windowInfo;
};

export default useWindowInfo;
