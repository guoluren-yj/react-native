import { colorVariable } from '@/styles/variable';
import { Button, Icon, Steps, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import ActionBar from './components/actionBar';
import FollowUpRecord from './components/followUpRecord';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');

  const tabs2 = [
    { title: '跟进记录', index: '1' },
    { title: '资料', index: '2' },
    { title: '任务记录', index: '3' }
  ];

  const clientInfo = {
    客户阶段: '了解产品',
    客户类型: '企业',
    客户身份: '招聘服务商',
    客户状态: '已启动',
    客户归属: '张小海（10.25）',
    协作: '李白、张三'
  };
  useEffect(() => {
    console.log('123', Taro.pxTransform(10));
  }, []);

  return (
    <View className={`${styles['page']} page-container`}>
      {/* 顶部信号区颜色 */}
      <StatusBar
        backgroundColor='#2660FF' // 背景色
      />
      <View>
        <Image src={Gradual} style={{ width: '100%', position: 'absolute', top: 0 }} />
        <View className={styles['page__header']}>
          <View
            onClick={() => {
              Taro.navigateBack({
                delta: 1
              });
            }}
          >
            <Icon name='left' color={colorVariable.colorGray2} size={iconSize} />
          </View>
          <View className={`${styles['page__header-title']}`}>深圳木为科技有限公司</View>
          <View className='flex flex-row'>
            <Text className='text-line-1 fs-28 mr-10'></Text>
            <Icon name='edit' color={colorVariable.colorGray2} />
          </View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']} flex flex-row px-32 ps-16`}>
          <View className='mr-16'>
            {Object.entries(clientInfo).map(([label, value]) => (
              <View key={label} className={`${styles['page__infor-label']} mr-10 text-tip ps-8`}>
                {label}
              </View>
            ))}
          </View>
          <View className='ml-24'>
            {Object.entries(clientInfo).map(([label, value]) => (
              <View key={label} className={`${styles['page__info-value']} text-subtitle ps-8`}>
                {value}
              </View>
            ))}
          </View>
        </View>

        {/* tab */}
        <Tabs
          tabs={tabs2}
          swipeable={false}
          animated={false}
          tabBarPosition='top'
          distanceToChangeTab={0.1}
          tabBarUnderlineStyle={{
            backgroundColor: '#2660FF',
            height: 4,
            borderRadius: pxTransformNumber(6),
            width: pxTransformNumber(40),
            marginLeft: pxTransformNumber(109)
          }}
          tabBarActiveTextColor='#2660FF'
          tabBarBackgroundColor={colorVariable.colorGray2}
          styles={{
            topTabBarSplitLine: {
              borderBottomWidth: 0
            }
          }}
          onChange={(tabData, index) => {
            console.log(tabData.index);
            setActiveIndex(tabData.index);
          }}
        />
      </View>

      {/* tab内容区 */}
      <ScrollView key={activeIndex} style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1200) }}>
        <WingBlank size='lg' style={{ marginTop: 20, paddingBottom: pxTransformNumber(150) }}>
          {activeIndex === '1' && <FollowUpRecord />}
        </WingBlank>
      </ScrollView>

      {/* 操作栏 */}
      <ActionBar />
    </View>
  );
};

export default Page;
