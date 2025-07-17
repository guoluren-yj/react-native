import { mergeTheme } from '@/theme';
import { Button, Icon, Input } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, ScrollView } from 'react-native';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';
import { SelectPageDataType, getData, resetData, setData } from '@/utils/transform';

import CheckboxTag from '@/components/checkbox-tag';
import FooterBtn from '@/components/footer-btn';

import styles from './index.module.scss';

type listType = {
  dataKey: string;
  dataValue: string;
  [key: string]: any;
};

const Page: React.FC = () => {
  const [value, setValue] = useState<string>('');
  const [selectPageData, setSelectPageData] = useState<SelectPageDataType | null>(null);
  const [selectData, setSelectData] = useState<listType[]>([]);
  const [list, setList] = useState<listType[]>([]);

  useLoad(() => {
    // 页面数据
    setSelectPageData(getData('selectPageData'));

    // 默认勾选
    setSelectData(getData('selectPageData')?.defaultValue || []);

    // 清空
    resetData('selectPageData');
  });

  useEffect(() => {
    // 接口数据
    const objList = [
      {
        label: '选项1',
        value: '1'
      },
      {
        label: '选项2',
        value: '2'
      },
      {
        label: '选项1',
        value: '3'
      },
      {
        label: '选项2',
        value: '4'
      }
    ];
    // 转为dataKey
    const paramsData: any = objList.map((item: any) => {
      return {
        dataKey: item[selectPageData?.dataKey || 'dataKey'],
        dataValue: item[selectPageData?.dataValue || 'dataValue'],
        ...item
      };
    });
    setList(paramsData);
  }, [selectPageData]);

  const goBack = () => {
    // 回到上一级
    Taro.navigateBack({
      delta: 1
    });
  };

  return (
    <View className={`${styles['page']} flex`}>
      <View className={`${styles['page__header']} line-bottom`}>
        <View
          onClick={() => {
            goBack();
          }}
        >
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
        <View className={`${styles['page__header-title']} text-center`}>{selectPageData?.title}</View>
        <View style={{ opacity: 0 }}>
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
      </View>
      {/* 内容区 */}
      <View className={`${styles['page__container']} flex`}>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>当前所属公司：</Text>
          <Text className='text-subtitle flex-1'>
            武汉乐了么东方神话公司中环世纪远古时代…武汉乐了么东方神话公司中环世纪远古时代…
          </Text>
        </View>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>服务客户身份：</Text>
          <Text className='text-subtitle flex-1'>
            武汉乐了么东方神话公司中环世纪远古时代…武汉乐了么东方神话公司中环世纪远古时代…
          </Text>
        </View>
        <View className='flex flex-row mb-20'>
          <Text className='text-tip'>请选择客户的实际身份（可多选），不在本公司服务范围则无法成为客户。</Text>
        </View>
      </View>
      <View className={`${styles['page__content-title']} flex`}>
        <Text className='text-title'>客户身份（可多选）</Text>
      </View>
      <View className={` ${styles['page__content']} flex`}>
        <CheckboxTag
          value={selectData.map((item: listType) => item.dataKey)}
          onChange={(val) => {
            const obj = list
              .filter((item: listType) => val.includes(item.value))
              ?.map((item: listType) => {
                return {
                  dataKey: item.value,
                  dataValue: item.label
                };
              });
            setSelectData(obj);
          }}
          options={list.map((item: listType) => {
            return { label: item.label, value: item.value };
          })}
        />
      </View>

      <FooterBtn
        onConfirm={() => {
          setData('selectValue', {
            selectPageData: selectPageData,
            selectList: selectData
          });
          goBack();
        }}
        onCancel={() => {
          goBack();
        }}
      />
    </View>
  );
};

export default Page;
