import { Button, Icon, Steps, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import CardTitle from '@/components/card-title';
import FollowCard from '@/pages/client/detail/components/followUpRecord/follow-card';

import ActionBar from './actionBar';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

const Step = Steps.Step;

const Page: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');

  const tabs = [
    { title: '跟进记录', index: '1' },
    { title: '资料详情', index: '2' },
    { title: '任务记录', index: '3' },
    { title: '应用信息', index: '4' },
    { title: '联系人', index: '5' },
    { title: '财务', index: '6' },
    { title: '合同', index: '7' }
  ];

  const clientInfo = {
    角色: '了解产品',
    手机号码: '企业',
    邮箱: '招聘服务商',
    创建时间: '2022-02-02 12:12'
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
            <Icon name='left' color={mergeTheme.colorGray2} size={iconSize} />
          </View>
          <View className={`${styles['page__header-title']}`} style={{ marginRight: pxTransformNumber(40) }}>
            杨景
          </View>
          <View className='flex flex-row'></View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']} flex flex-row px-32 ps-8`} style={{ marginBottom: 0 }}>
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

        <WingBlank size='lg' style={{ marginTop: pxTransformNumber(20) }}>
          <CardTitle text='跟进记录' noPt />
        </WingBlank>
        <ScrollView
          key={activeIndex}
          style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(500) }}
        >
          <WingBlank size='lg' style={{ marginTop: pxTransformNumber(20) }}>
            {/* 跟进记录 */}
            <View style={{ marginRight: pxTransformNumber(20) }}>
              <Steps size='small' current={0}>
                {[{ name: 'error' }, {}, {}, {}, {}].map((item: any, index: any) => (
                  <Step
                    key={index}
                    size='small'
                    title={
                      <View style={{ width: '100%' }}>
                        <FollowCard />
                      </View>
                    }
                    renderIcon={() => {
                      return null;
                    }}
                  />
                ))}
              </Steps>
            </View>
          </WingBlank>
        </ScrollView>
      </View>

      {/* 操作栏 */}
      <ActionBar />
    </View>
  );
};

export default Page;
