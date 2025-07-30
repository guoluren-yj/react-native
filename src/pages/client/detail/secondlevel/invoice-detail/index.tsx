import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import {
  blockToSchema,
  extJsonToObject,
  formatSchemaToValue,
  formatValueToSchema,
  getApiFieldByBlockCode,
  mergeSchema
} from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { getTenantCustomerInvoiceDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';
import MissionCard from '@/pages/client/detail/components/mission-log/mission-card';

import ActionBar from './actionBar';

import styles from './index.module.scss';

type PageProps = {
  id: any; // 客户Id
  invoiceId: string; // 发票Id
  tenantCustomerId: string; // 客户id
};
const Component = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { id, invoiceId, tenantCustomerId } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [baseInfo, setBaseInfo] = useState<API.Client.QueryDetailRow>({});

  const mergeSchemaConfig: any = [
    {
      blockCode: 1206000,
      editFeild: [],
      pushFeild: [
        {
          name: '1206000,create_time',
          title: '创建时间',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1206000,attachment_list',
          title: '合同附件',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'attachments',
          'x-component-props': {
            fileTypeKey: 'fileTypeDesc',
            max: 5
          }
        }
      ]
    }
  ];
  useEffect(() => {
    getSchemaConfig();
  }, []);

  useDidShow(() => {
    loadDetail(schema);
  });

  /** 加载详情 */
  const loadDetail = async (schemaConfig: any) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await getTenantCustomerInvoiceDetail({ id: invoiceId });
      const result: any = res?.data ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1206000': { ...result, ...extJsonToObject(result?.extJson) }
        },
        fullDict
      );
      setBaseInfo({
        ...newValue,
        '1206000,handled_by_id': newValue['1206000,handled_by_id_value']
      });
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode: 1200000, isDetail: 1, blockCode: 1206000 });
      const newSchema: API.Common.SchemaConfig[] = mergeSchema(
        blockToSchema(res.data.records, 'listItem'),
        mergeSchemaConfig
      );

      const schemaConfig: any = [...newSchema];

      loadDetail(schemaConfig);
      setSchema(schemaConfig);
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']} page-container`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={new Date().getTime()}>
            <View
              style={{
                minHeight: pxTransformNumber(schemaItem?.properties.length * 83.5)
              }}
            >
              <SchemaView schema={schemaItem?.properties} schemaValue={baseInfo} />
            </View>
          </View>
        );
      })}
      {/* 操作栏 */}
      <ActionBar detail={baseInfo} invoiceId={invoiceId} tenantCustomerId={tenantCustomerId} />
    </View>
  );
};

export default Component;
