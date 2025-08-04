import { Badge } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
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

  return (
    <View className={styles['page__tab']}>
      {tabs.map((item, index) => (
        <Badge key={index} text={item.unReadCount}>
          <View
            className={`${styles['page__tab-tab-item']} ${item.unReadCount > 9 ? styles['page__tab-tab-item-page-max'] : Platform.OS === 'android' ? styles['page__tab-tab-item-page-mine-android'] : styles['page__tab-tab-item-page-mine']}`}
            onClick={() => selectedAction(item.categoryId)}
          >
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
        </Badge>
      ))}
    </View>
  );
});

export default TabView;
