import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useRef } from 'react';

const useModal = () => {
  const drawer: any = useRef();

  const onOpenChange = (isOpen: any) => {
    console.log('111');
    if (!isOpen) Taro.showTabBar({ animation: false });
  };

  useDidShow(() => {
    console.log('componentDidShow');
  });

  return {
    drawer,
    onOpenChange
  };
};

export default useModal;
