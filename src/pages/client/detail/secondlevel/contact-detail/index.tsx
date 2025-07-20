import { Button, Icon, Steps, Tabs, WingBlank } from '@ant-design/react-native';
import { Image, Picker, Text, View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StatusBar } from 'react-native';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { blockToSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryTenantFieldsByBlock } from '@/services/common';

import FollowUpRecord from '../../components/followUpRecord';
import SchemaView from '@/components/schema-view';

import ActionBar from './actionBar';

import Gradual from '@/assets/images/gradual.png';

import styles from './index.module.scss';

type PageProps = {
  moduleCode: string;
};
const Page: React.FC = () => {
  const pageRouter = useRouter<PageProps>();
  const { moduleCode } = pageRouter.params;
  const [activeIndex, setActiveIndex] = useState<string | undefined>('1');
  const [refreshing, setRefreshing] = useState(false);
  const [schema, setSchema] = useState<any[]>([]); // 页面配置信息

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1203000,
      // 需要新增的字段
      feild: [],
      // 需要被筛选掉的字段名
      filterFeild: [],
      // 如果配置没有返回，则填充需要隐藏的字段名
      fillFeild: []
    }
  ];

  useEffect(() => {
    // getSchemaConfig();
  }, []);

  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode: Number(moduleCode), isDetail: 1, blockCode: 1203000 });
      const blockToSchemaArr = blockToSchema(res.data.records, 'listItem') || [];

      // 处理需要展示的区块
      const newSchema = [
        ...blockToSchemaArr.map((item: any, index) => {
          // 筛选需要过滤的字段
          const obj = customSchemaFeild.find((feild: any) => feild.blockCode === item.name);
          if (obj) {
            return {
              ...item,
              properties: [
                ...(blockToSchemaArr[index].properties?.filter((feild: any) => {
                  return obj?.filterFeild ? !obj?.filterFeild?.includes(feild.name) : true;
                }) || []),
                // 新增区块里面的自定义字段
                ...obj?.feild
              ]
            };
          }
          return item;
        })
      ];

      setSchema(newSchema);
    } catch (error) {
      console.log(error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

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
          <View className={`${styles['page__header-title']}`}>深圳木为科技有限公司</View>
          <View className='flex flex-row'>
            <Text className='text-line-1 fs-28 mr-10'></Text>
            <Icon name='edit' color={mergeTheme.colorGray2} />
          </View>
        </View>

        {/* 客户信息卡片 */}
        <View className={`${styles['page__info-card']} flex flex-row px-32 ps-8`}>
          {schema.map?.((schemaItem: any, idx: number) => {
            return (
              <SchemaView
                key={idx}
                schema={schemaItem?.properties}
                schemaValue={{
                  searchUserIds: '123',
                  groupCodes: '456'
                }}
              />
            );
          })}
        </View>
      </View>

      {/* tab内容区 */}
      <ScrollView
        key={activeIndex}
        style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1200) }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <WingBlank size='lg' style={{ marginTop: pxTransformNumber(20), paddingBottom: pxTransformNumber(150) }}>
          {/* 跟进记录 */}
          <FollowUpRecord moduleCode={1200000} />
        </WingBlank>
      </ScrollView>

      {/* 操作栏 */}
      <ActionBar />
    </View>
  );
};

export default Page;
