import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { queryCustomerContacts } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import ContactCard from './contact-card';

import styles from './index.module.scss';

type Props = {
  moduleCode: number;
  detail: any;
};
const Component: React.FC<Props> = (props) => {
  const { moduleCode, detail } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [list, setList] = useState<API.Client.QueryDetailRow[]>([]);

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1203000,
      // 需要新增的字段
      feild: [],
      // 需要被筛选掉的字段名
      filterFeild: ['phone', 'name', 'email', 'role_type'],
      // 如果配置没有返回，则填充需要隐藏的字段名
      fillFeild: []
    }
  ];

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
      const res = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1203000 });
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

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryCustomerContacts({
        id: detail?.id,
        pageIndex: 1,
        pageSize: 99999,
        followType: '',
        contactsName: ''
      });
      console.log(res?.data?.records);
      setList(res?.data?.records ?? null);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <CardTitle text={schemaItem.title} noPt />
            {[...list].map((item: any, key) => {
              const formatValue: any = {};
              Object.keys(item).forEach((keys: string) => {
                formatValue[camelToSnake(keys)] = item[keys];
              });
              console.log(formatValue);
              return (
                <View key={key} className='mb-10'>
                  <ContactCard moduleCode={moduleCode} schemaValue={formatValue} detail={detail} />
                  {/* <SchemaView
                    schema={schemaItem?.properties}
                    schemaValue={{
                      searchUserIds: '123',
                      groupCodes: '456'
                    }}
                  /> */}
                </View>
              );
            })}
          </View>
        );
      })}
    </View>
  );
};

export default Component;
