import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { StyleSheet } from 'react-native';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import styles from './index.module.scss';

const stylesSt = StyleSheet.create({
  textDefault: {
    marginTop: pxTransformNumber(8),
    fontSize: pxTransformNumber(22),
    color: mergeTheme.colorGray10
  }
});

type ComponentProps = {
  detail: any;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { detail } = props;

  return (
    <View className={`${styles['component']}`}>
      <View className='flex flex-row justify-between items-center px-32 ps-8'>
        <View
          className='flex flex-col items-center'
          onClick={() => {
            Taro.navigateTo({
              url: `/pages/clue/follow/index?clientId=${detail.id}&clientName=${detail.companyName}&clientStatus=${detail.status}`
            });
          }}
        >
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            写新跟进
          </Text>
        </View>

        <View
          className='flex flex-col items-center'
          onClick={() => {
            Taro.navigateTo({
              url: `/pages/clue/task/index?clientId=${detail.id}`
            });
          }}
        >
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='plus' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            新建任务
          </Text>
        </View>

        <View
          className='flex flex-col items-center'
          onClick={() => {
            if (detail.isTransformCustomer === 1) {
              Taro.showToast({
                title: '已转为客户，无需操作',
                icon: 'none'
              });
              return;
            }
            Taro.navigateTo({
              url: `/pages/client/add/index?leadsId=${detail.id}`
            });
          }}
        >
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='user-switch' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            转为客户
          </Text>
        </View>

        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='ellipsis' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            更多操作
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Component;
