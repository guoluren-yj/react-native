import { Badge } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useState } from 'react';

import { messageCategory } from '@/services/information';

import styles from './index.module.scss';

type TProps = {
  selectedAction: (selectedTab: number) => void;
  selectedCategoryId: number;
};
const TabView = (props: TProps) => {
  const { selectedAction, selectedCategoryId } = props;
  const [tabs, setTabs] = useState<any[]>([]);

  useEffect(() => {
    Taro.eventCenter.on('MessageEvent', (data) => {
      console.log('收到事件TabView:', data);
      getMessageCategory();
    });
    // return () => {
    //   Taro.eventCenter.off('MessageEvent');
    // };
  }, [selectedAction, selectedCategoryId]);

  useDidShow(() => {
    getMessageCategory();
  });

  const getMessageCategory = async (init = false) => {
    try {
      const res = await messageCategory();
      setTabs(res.data.records);

      init && selectedAction(res.data.records[0].categoryId);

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
    } catch (error) {}
  };

  return (
    <View className={styles['page__tab']}>
      {tabs.map((item, index) => (
        <Badge key={index} text={item.unReadCount}>
          <View className={styles['page__tab-tab-item']} onClick={() => selectedAction(item.categoryId)}>
            <Text
              className={
                selectedCategoryId === item.categoryId
                  ? styles['page__tab-tab-item-title-selected']
                  : styles['page__tab-tab-item-title-unselected']
              }
            >
              {item.categoryName}
            </Text>
            <View
              className={`${styles['page__tab-tab-item-line']} ${
                selectedCategoryId === item.categoryId
                  ? styles['page__tab-tab-item-line-selected']
                  : styles['page__tab-tab-item-line-unselected']
              }`}
            />
          </View>
        </Badge>
      ))}
    </View>
  );
};

export default TabView;
