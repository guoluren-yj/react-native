import { Badge } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useState } from 'react';

import styles from './index.module.scss';

const tabs = [{ title: '任务' }, { title: '线索' }, { title: '客户' }];

const TabView = () => {
  const [selectedTab, setSelectedTab] = useState<number>(0);
  return (
    <View className={styles['page__tab']}>
      {tabs.map((item, index) => (
        <Badge key={index} text={2}>
          <View className={styles['page__tab-tab-item']} onClick={() => setSelectedTab(index)}>
            <Text
              className={
                selectedTab === index
                  ? styles['page__tab-tab-item-title-selected']
                  : styles['page__tab-tab-item-title-unselected']
              }
            >
              {item.title}
            </Text>
            <View
              className={`${styles['page__tab-tab-item-line']} ${
                selectedTab === index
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
