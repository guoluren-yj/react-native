import { Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';

import { formatToDateTime } from '@/utils/date-util';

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
        <Text className='text-title'>{formatToDateTime(row?.followTime)}</Text>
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
      <View className='flex flex-row items-center  justify-between ps-8'>
        <Text className='text-subtitle' style={{ width: '74%' }} numberOfLines={1}>
          {row?.companyName || '-'}
        </Text>
        <Text
          className='text-subtitle'
          style={{
            width: '25%',
            textAlign: 'right'
          }}
          numberOfLines={1}
        >
          {row?.principalName}
        </Text>
      </View>
      <Text className='text-title' numberOfLines={1}>
        {row?.taskContent}
      </Text>
    </View>
  );
};

export default Component;
