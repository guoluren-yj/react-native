import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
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
            <Icon name='file-search' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            查看发票
          </Text>
        </View>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='download' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            下载发票
          </Text>
        </View>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            编辑发票
          </Text>
        </View>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='delete' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            删除发票
          </Text>
        </View>
      </View>
    </View>
  );
};
