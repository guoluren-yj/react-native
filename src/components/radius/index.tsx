import { Text, View } from '@tarojs/components';

import { pxTransformNumber } from '@/utils/tools';

export default (props: { bgColor: string }) => {
  const { bgColor } = props;

  return (
    <View
      style={{
        width: pxTransformNumber(20),
        height: pxTransformNumber(20),
        backgroundColor: bgColor,
        borderRadius: 100,
        marginRight: pxTransformNumber(10)
      }}
    />
  );
};
