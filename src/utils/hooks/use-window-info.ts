import Taro from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

type WindowInfo = {
  /** 状态栏高度 */
  statusBarHeight: number;
  /** 窗口高度 */
  windowHeight: number;
};

const useWindowInfo = () => {
  const [windowInfo, setWindowInfo] = useState<WindowInfo>({
    statusBarHeight: 0,
    windowHeight: 0
  });

  useEffect(() => {
    const res = Taro.getSystemInfoSync();
    setWindowInfo({
      // 状态栏高度
      statusBarHeight: res.platform === 'ios' ? (res.statusBarHeight ?? 0) : 0,
      windowHeight: res.windowHeight ?? 0
    });
  }, []);

  return windowInfo;
};

export default useWindowInfo;
