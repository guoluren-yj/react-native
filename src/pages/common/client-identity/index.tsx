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
  disabled?: boolean;
  [key: string]: any;
};

const Page: React.FC = () => {
  const [value, setValue] = useState<string>('');
  const [selectClientIdentityData, setSelectClientIdentityData] = useState<SelectPageDataType | null>(null);
  const [selectData, setSelectData] = useState<listType[]>([]);
  const [list, setList] = useState<listType[]>([]);

  useLoad(() => {
    // 页面数据
    setSelectClientIdentityData(getData('selectPageData'));

    // 默认勾选
    setSelectData(getData('selectPageData')?.defaultValue || []);

    // 清空
    resetData('selectPageData');
  });

  useEffect(() => {
    // 接口数据
    const objList = [
      {
        dataKey: '1',
        dataValue: '测试',
        phone: '15907224947',
        role: '角色',
        a: 'xxxx'
      },
      {
        dataKey: '2',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试',
        disabled: true
      },
      {
        dataKey: '3',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '4',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '5',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '6',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '7',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '8',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '9',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '10',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '11',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '12',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '13',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '14',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '15',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '16',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '17',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '18',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '19',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '20',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '21',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '22',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '23',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试333'
      },
      {
        dataKey: '24',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试123'
      }
    ];
    // 转为dataKey
    const paramsData: any = objList.map((item: any) => {
      return {
        dataKey: item[selectClientIdentityData?.dataKey || 'dataKey'],
        dataValue: item[selectClientIdentityData?.dataValue || 'dataValue'],
        ...item
      };
    });
    setList(paramsData);
  }, [selectClientIdentityData]);

  // 查找当前数据是否选中
  const getCheck = (data: listType) => {
    return selectData.find((item: listType) => item.dataKey === data.dataKey);
  };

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
        <View className={`${styles['page__header-title']} text-center`}>{selectClientIdentityData?.title}</View>
        <View style={{ opacity: 0 }}>
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
      </View>
      {/* 内容区 */}

      <View className={`${styles['page__content__container']}`}>
        <CheckboxTag
          value={['1', '2']}
          options={[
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
          ]}
        />
      </View>

      <FooterBtn
        onConfirm={() => {
          console.log(selectData);
          setData('selectValue', selectData);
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
