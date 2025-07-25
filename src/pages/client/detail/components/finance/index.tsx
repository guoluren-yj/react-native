import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useLoad } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema, formatSchemaToValue, formatValueToSchema, getApiFieldByBlockCode } from '@/utils/schema';
import { camelToSnake, pxTransformNumber } from '@/utils/tools';

import { queryInvoiceConfigByTenantCustomerId, queryTenantBankByTenantCustomerId } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import InvoiceInformation from './invoiceInformation';

import styles from './index.module.scss';

type Props = {
  moduleCode: number;
  detail: any;
};
const Component: React.FC<Props> = (props) => {
  const { moduleCode, detail } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [baseInfo, setBaseInfo] = useState<any>({});

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1204000,
      // 需要新增的字段
      feild: [
        {
          name: 'create_time',
          title: '录入时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker'
        }
      ]
    },
    {
      // 对应区块的name
      blockCode: 1205000,
      // 需要新增的字段
      feild: [
        {
          name: 'mobile',
          title: '电话',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'create_time',
          title: '录入时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker'
        }
      ]
    }
  ];

  useEffect(() => {
    getSchemaConfig();
    loadDetail();
  }, []);

  useDidShow(() => {
    loadDetail();
  });

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res1 = await queryInvoiceConfigByTenantCustomerId({ tenantCustomerId: detail?.id });
      const res2 = await queryTenantBankByTenantCustomerId({ tenantCustomerId: detail?.id });
      const result1: any = res1?.data ?? {};
      const result2: any = res2?.data ?? {};
      const result = { ...result1, ...result2 };
      const formatValue: any = {};
      Object.keys(result).forEach((key) => {
        formatValue[camelToSnake(key)] = result[key];
      });
      console.log('values', formatValue);
      setBaseInfo(formatValue);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };
  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res1 = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1204000 });
      const res2 = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1205000 });

      const blockToSchemaArr = blockToSchema([...res1.data.records, ...res2.data.records], 'listItem', true) || [];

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

      console.log('jhhhhhhhhhhhhh', newSchema[0]);
      setSchema(newSchema);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx} style={{ paddingBottom: pxTransformNumber(40) }}>
            <CardTitle text={schemaItem.title} noPt />
            <SchemaView schema={schemaItem?.properties} schemaValue={{ ...baseInfo }} />
          </View>
        );
      })}
      <InvoiceInformation moduleCode={moduleCode} />
    </View>
  );
};

export default Component;
