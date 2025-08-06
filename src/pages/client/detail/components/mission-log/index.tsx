import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { blockToSchema } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { queryTaskRecord } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CardTitle from '@/components/card-title';
import Empty from '@/components/empty';

import MissionCard from './mission-card';

import styles from './index.module.scss';

type Props = {
  moduleCode: number;
  detailId: number | undefined;
};
const Component: React.FC<Props> = (props) => {
  const { t } = useTranslation(['client', 'common']);
  const { moduleCode, detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [list, setList] = useState<API.Client.QueryDetailRow[]>([]);

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1209000,
      // 需要新增的字段
      feild: [
        // {
        //   name: 'searchUserIds1',
        //   title: '自定义字段',
        //   'x-decorator': 'FormItem',
        //   'x-component': 'Input'
        // }
      ],
      // 需要被筛选掉的字段名
      filterFeild: ['task_status', 'task_content', 'follow_time'],
      // 如果配置没有返回，则填充需要隐藏的字段名
      fillFeild: []
    }
  ];

  // 加载页面数据
  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryTaskRecord({
        bizId: detailId,
        bizType: '2',
        pageIndex: 1,
        pageSize: 99999
      });
      setList(res?.data?.records ?? null);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  useEffect(() => {
    getSchemaConfig();
    loadDetail();
  }, []);

  useDidShow(() => {
    loadDetail();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode,
        isDetail: 1,
        blockCode: 1209000,
        isEnableBlock: 1,
        isEnable: 1
      });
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
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <CardTitle text={schemaItem.title} noPt />
            {list.map((item: any, key) => {
              const formatValue: any = {};
              Object.keys(item).forEach((keys: string) => {
                formatValue[camelToSnake(keys)] = item[keys];
              });
              return (
                <View key={key} className='mb-10'>
                  <TouchableOpacityIcon
                    onPress={() => {
                      Taro.navigateTo({
                        url: `/pages/common/mission-log-detail/index?id=${item.id}&bizType=2`
                      });
                    }}
                  >
                    <MissionCard fillFeild={customSchemaFeild[0].fillFeild} schemaValue={formatValue} />
                  </TouchableOpacityIcon>
                </View>
              );
            })}
          </View>
        );
      })}

      {list.length === 0 ? (
        <View className='flex flex-col items-center justify-center'>
          <Empty />
        </View>
      ) : null}
    </View>
  );
};

export default Component;
