import { Badge } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { pxTransform, useDidShow } from '@tarojs/taro';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { Platform } from 'react-native';

import { mergeTheme } from '@/theme';

import { messageCategory } from '@/services/information';

import styles from './index.module.scss';

type TProps = {
  selectedAction: (selectedTab: number) => void;
  selectedCategoryId: number;
};
const TabView = forwardRef((props: TProps, ref: any) => {
  const ThemeColor = mergeTheme.brand_primary;
  const { selectedAction, selectedCategoryId } = props;
  const [tabs, setTabs] = useState<any[]>([]);
  useImperativeHandle(ref, () => ({
    getMessageCategory
  }));

  const getMessageCategory = async (init = false) => {
    try {
      const res = await messageCategory();
      setTabs(res.data.records);
      if (selectedCategoryId === 0) {
        selectedAction(res.data.records[0].categoryId);
      }

      let total = 0;
      res.data.records.forEach((item: any) => {
        total += item.unReadCount;
      });

      if (total > 0) {
        Taro.setTabBarBadge({
          index: 3,
          text: total > 99 ? '99+' : total.toString()
        });
      }
      if (total === 0) {
        Taro.removeTabBarBadge({
          index: 3
        });
      }
    } catch (error) {}
  };

  const getMarginLeft = (unReadCount: number) => {
    if (unReadCount < 10) {
      return Number(pxTransform(30));
    }
    if (unReadCount > 99) {
      return Number(pxTransform(60));
    }
    return Number(pxTransform(50));
  };

  return (
    <View className={styles['page__tab']}>
      {tabs.map((item, index) => (
        <View key={index} className={`${styles['page__tab-tab-item']}`} onClick={() => selectedAction(item.categoryId)}>
          <View className='flex flex-row items-center'>
            <View className='flex flex-col items-center'>
              <Text
                className={styles['page__tab-tab-item-title']}
                style={{
                  color: selectedCategoryId === item.categoryId ? ThemeColor : '#000'
                }}
              >
                {item.categoryName}
              </Text>
              <View
                className={`${styles['page__tab-tab-item-line']}`}
                style={{
                  backgroundColor: selectedCategoryId === item.categoryId ? ThemeColor : 'transparent'
                }}
              />
            </View>
            {item.unReadCount > 0 && (
              <Badge
                text={item.unReadCount > 99 ? '99+' : item.unReadCount}
                style={{ marginTop: Number(-pxTransform(40)), marginLeft: getMarginLeft(item.unReadCount) }}
              />
            )}
          </View>
        </View>
      ))}
    </View>
  );
});

export default TabView;
