import { colorVariable } from '@/styles/variable';
import { Button, Icon, Steps, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

export default () => {
  return (
    <View
      className={`${styles['page__footer']} ps-pxTransformNumber(16)`}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fff',
        zIndex: 999,
        paddingBottom: pxTransformNumber(40)
      }}
    >
      <View className='flex flex-row justify-between items-center px-32 ps-8'>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='edit' color={colorVariable.colorGray10} size={iconSize} />
          </View>
          <Text
            style={{
              marginTop: pxTransformNumber(8),
              fontSize: pxTransformNumber(28),
              color: colorVariable.colorGray10
            }}
          >
            写新跟进
          </Text>
        </View>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='plus' color={colorVariable.colorGray10} size={iconSize} />
          </View>
          <Text
            style={{
              marginTop: pxTransformNumber(8),
              fontSize: pxTransformNumber(28),
              color: colorVariable.colorGray10
            }}
          >
            新建任务
          </Text>
        </View>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='reload' color={colorVariable.colorGray10} size={iconSize} />
          </View>
          <Text
            style={{
              marginTop: pxTransformNumber(8),
              fontSize: pxTransformNumber(28),
              color: colorVariable.colorGray10
            }}
          >
            变更阶段
          </Text>
        </View>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='ellipsis' color={colorVariable.colorGray10} size={iconSize} />
          </View>
          <Text
            style={{
              marginTop: pxTransformNumber(8),
              fontSize: pxTransformNumber(28),
              color: colorVariable.colorGray10
            }}
          >
            更多操作
          </Text>
        </View>
      </View>
    </View>
  );
};
