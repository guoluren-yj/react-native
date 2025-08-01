import { Image, Text, View } from '@tarojs/components';
import { ScrollView } from 'react-native';

import { mergeTheme } from '@/theme';

import styles from './index.module.scss';

type Props = {
  tabs: { title: string }[];
  selectedTab: any;
  setSelectedTab: (index: number) => void;
  scrollEnabled?: boolean;
};
const Tabs = (props: Props) => {
  const { tabs, selectedTab, setSelectedTab, scrollEnabled } = props;

  return (
    <View className={styles['page__top']}>
      <View className={styles['page__tab']}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} scrollEnabled={scrollEnabled}>
          {tabs.map((item: any) => (
            <View className={styles['page__tab-tab-item']} key={item.index} onClick={() => setSelectedTab(item.index)}>
              <Text
                style={{
                  color: selectedTab == item.index ? mergeTheme.brand_primary : mergeTheme.colorBlack
                }}
                className={
                  selectedTab == item.index
                    ? styles['page__tab-tab-item-title-selected']
                    : styles['page__tab-tab-item-title-unselected']
                }
              >
                {item.title}
              </Text>
              <View
                style={{
                  backgroundColor: selectedTab == item.index ? mergeTheme.brand_primary : 'transparent'
                }}
                className={`${styles['page__tab-tab-item-line']} ${
                  selectedTab == item.index
                    ? styles['page__tab-tab-item-line-selected']
                    : styles['page__tab-tab-item-line-unselected']
                }`}
              />
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default Tabs;
