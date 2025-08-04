import { View } from '@tarojs/components';
import React from 'react';
import { Platform, StatusBar } from 'react-native';

import { mergeTheme } from '@/theme';
import useWindowInfo from '@/utils/hooks/use-window-info';

import styles from './index.module.scss';

type ComponentProps = {
  backgroundColor?: string;
};

const Component = (props: ComponentProps) => {
  const { backgroundColor } = props;
  const { statusBarHeight } = useWindowInfo();
  return (
    <>
      {Platform.OS === 'ios' ? (
        <View
          className={`${styles['component']}`}
          style={{ height: statusBarHeight, backgroundColor: backgroundColor || mergeTheme.rnStatusBarBackgroundColor }}
        />
      ) : (
        <StatusBar backgroundColor={backgroundColor || mergeTheme.rnStatusBarBackgroundColor} />
      )}
    </>
  );
};

export default Component;
