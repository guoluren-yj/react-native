import { Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useSelector } from 'react-redux';

import { RootState } from '@/store';
import { DATE_TIME_MINUTE_FORMAT, formatToDateTime } from '@/utils/date-util';
import { getTextByDict } from '@/utils/tools';

import styles from './index.module.scss';

const MapStatus: any = {
  0: '#999', // 未开始
  1: '#18BE6B', //进行中
  2: '#000', // 已经完成
  3: '#999', //已取消
  4: '#F33F3F' //已超时
};
type ComponentProps = {
  row: any;
};

const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { row } = props;
  const { bizType } = row; // bizType1：线索；2：客户
  return (
    <View
      className={`${styles['home-item']} line-bottom`}
      onClick={() => {
        Taro.navigateTo({
          url: `/pages/common/mission-log-detail/index?bizType=${bizType}&id=${row?.id}`
        });
      }}
    >
      <View className={styles['home-item__top']}>
        {/* <Text className='text-btn '>{formatToDateTime(row?.followTime, DATE_TIME_MINUTE_FORMAT)}</Text> */}
        <Text className='text-content ' style={{ width: '74%' }} numberOfLines={1}>
          {row?.companyName || '-'}
        </Text>
        <View className={styles['home-item__top-right']}>
          <View
            className={`${styles['home-item__top-right-doc']}`}
            style={{ backgroundColor: MapStatus[row?.taskStatus || 0] }}
          />
          <Text
            className='text-hint '
            style={{
              color: MapStatus[row?.taskStatus || 0],
              marginLeft: Number(pxTransform(8))
            }}
          >
            {getTextByDict(fullDict['crm.taskStatus'], `${row?.taskStatus}`)}
          </Text>
        </View>
      </View>
      <View className='flex flex-row items-center  justify-between ps-8'>
        <Text className='text-subtitle' numberOfLines={1}>
          {row?.taskContent || '-'}
        </Text>
        <Text
          className='text-content '
          style={{
            width: '25%',
            textAlign: 'right'
          }}
          numberOfLines={1}
        >
          {row?.followUpName || '-'}
        </Text>
      </View>
    </View>
  );
};

export default Component;
