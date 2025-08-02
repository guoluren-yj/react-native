import { Text, View } from '@tarojs/components';
import { ReactElement } from 'react';

import { mergeTheme } from '@/theme';
import { pxTransformNumber } from '@/utils/tools';

export default (props: { children: ReactElement; padding?: number; style?: any }) => {
  const { children, padding = 24, style } = props;
  return (
    <View
      style={{
        backgroundColor: mergeTheme.brand_primary,
        padding: pxTransformNumber(padding),
        ...style
      }}
      className='rounded'
    >
      {children}
    </View>
  );
};
