import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, formatValueToSchema } from '@/utils/schema';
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
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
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
          name: '1204000,create_time',
          title: t('client.clientDetail.finance.entryTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        }
      ]
    },
    {
      // 对应区块的name
      blockCode: 1205000,
      // 需要新增的字段
      feild: [
        {
          name: '1205000,create_time',
          title: t('client.clientDetail.finance.entryTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        }
      ]
    }
  ];

  useEffect(() => {
    getSchemaConfig();
  }, []);

  useDidShow(() => {
    getSchemaConfig();
    loadDetail(schema);
  });

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res1 = await queryInvoiceConfigByTenantCustomerId({ tenantCustomerId: detail?.id });
      const res2 = await queryTenantBankByTenantCustomerId({ tenantCustomerId: detail?.id });
      const result1: any = res1?.data ?? {};
      const result2: any = res2?.data ?? {};
      const formatValue1: any = {};
      Object.keys(result1).forEach((key) => {
        formatValue1[camelToSnake(key)] = result1[key];
      });
      const formatValue2: any = {};
      Object.keys(result2).forEach((key) => {
        formatValue2[camelToSnake(key)] = result2[key];
      });
      const obj1: any = {};
      JSON.parse(formatValue1?.ext_json)?.forEach((item: any) => {
        obj1[item.fieldCode] = item.fieldValue;
      });
      const obj2: any = {};
      JSON.parse(formatValue2?.ext_json)?.forEach((item: any) => {
        obj2[item.fieldCode] = item.fieldValue;
      });
      const values = formatValueToSchema(
        schemaConfig,
        {
          '1204000': {
            ...formatValue2,
            ...obj2
          },
          '1205000': {
            ...formatValue1,
            ...obj1
          }
        },
        fullDict
      );
      setBaseInfo(values);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };
  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res1 = await queryTenantFieldsByBlock({
        moduleCode,
        isDetail: 1,
        blockCode: 1204000,
        isEnableBlock: 1,
        isEnable: 1
      });
      const res2 = await queryTenantFieldsByBlock({
        moduleCode,
        isDetail: 1,
        blockCode: 1205000,
        isEnableBlock: 1,
        isEnable: 1
      });

      const blockToSchemaArr = blockToSchema([...res1.data.records, ...res2.data.records], 'listItem') || [];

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

      loadDetail(newSchema);
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View
            key={schemaItem?.name}
            style={{
              paddingBottom: pxTransformNumber(40),
              minHeight: pxTransformNumber(schemaItem?.properties.length * 100)
            }}
          >
            <CardTitle text={schemaItem.title} noPt />
            <SchemaView key={schemaItem?.name} schema={[...(schemaItem?.properties || [])]} schemaValue={baseInfo} />
          </View>
        );
      })}
      {detail?.id && <InvoiceInformation detail={detail} tenantCustomerId={detail?.id} />}
    </View>
  );
};

export default Component;
