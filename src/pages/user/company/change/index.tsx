import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import { useState } from 'react';

import styles from './index.module.scss';

const ChangCompanyList = () => {
  const [selectedCompany, setSelectedCompany] = useState(0);

  const renderItem = (item: any, index: number) => {
    return (
      <View key={index} className={`line-top ${styles['page-item']}`} onClick={() => setSelectedCompany(index)}>
        <Text
          className='text-title'
          style={{
            color: selectedCompany === index ? mergeTheme.colorBrand6 : '#333333'
          }}
        >
          {item}
        </Text>
        {selectedCompany === index ? (
          <Icon style={{ marginLeft: 'auto' }} name='check' color={mergeTheme.colorBrand6} />
        ) : null}
      </View>
    );
  };
  return (
    <View className='page-container'>
      <Text className={`${styles['page-top']} text-title`}>请选择公司</Text>
      <ScrollView className={styles['page-list']}>{[1, 2, 3].map((item, index) => renderItem(item, index))}</ScrollView>
      <View className={styles['page-bottom']}>
        <Button
          type='primary'
          style={{
            borderRadius: 32
          }}
        >
          确定
        </Button>
      </View>
    </View>
  );
};
export default ChangCompanyList;
