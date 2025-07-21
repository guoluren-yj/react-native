import { Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';

import styles from './index.module.scss';

const MapStatus = {
  0: '#cccccc',
  1: '#18be6b',
  2: '#f33f3f'
};
type ComponentProps = {
  row: any;
};

const Component: React.FC<ComponentProps> = (props) => {
  const { row } = props;
  return (
    <View className={`${styles['home-item']} line-bottom`}>
      <View className={styles['home-item__top']}>
        <Text className='text-title'>这是任务名称</Text>
        <View className={styles['home-item__top-right']}>
          <View className={`${styles['home-item__top-right-doc']}`} style={{ backgroundColor: MapStatus[0] }} />
          <Text
            className='text-subtitle'
            style={{
              color: MapStatus[0],
              marginLeft: Number(pxTransform(8))
            }}
          >
            未开始
          </Text>
        </View>
      </View>
      <View className='flex flex-row items-center ps-8'>
        <Text className='text-subtitle'>这是任务负责人</Text>
        <Text
          className='text-subtitle'
          style={{
            marginLeft: 'auto'
          }}
        >
          这是任务负责人
        </Text>
      </View>
      <Text className='text-title'>这是任务内容</Text>
    </View>
  );
};

export default Component;
