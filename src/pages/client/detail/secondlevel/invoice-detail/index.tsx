import { View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, extJsonToObject, formatValueToSchema, mergeSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { getTenantCustomerInvoiceDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaView from '@/components/schema-view';

import ActionBar from './actionBar';

import styles from './index.module.scss';

type PageProps = {
  id: any; // 客户Id
  invoiceId: string; // 发票Id
  tenantCustomerId: string; // 客户id
};
const Component = () => {
  const { t } = useTranslation(['client', 'common']);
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
          title: t('client.clientDetail.invoice.createTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1206000,attachment_list',
          title: t('client.clientDetail.invoice.contractAttachment'),
          'x-decorator': 'FormItem',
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
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.invoiceDetail')
    });
  }, []);

  useDidShow(() => {
    loadDetail(schema);
  });

  /** 加载详情 */
  const loadDetail = async (schemaConfig: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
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
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        isDetail: 1,
        blockCode: 1206000,
        isEnableBlock: 1,
        isEnable: 1
      });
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
      <ScrollView>
        {schema.map?.((schemaItem: any, idx: number) => {
          return (
            <View key={idx}>
              <View
                style={{
                  minHeight: pxTransformNumber(schemaItem?.properties.length * 83.5)
                }}
              >
                <SchemaView schema={schemaItem?.properties} schemaValue={baseInfo} />
                <SchemaView schema={schemaItem?.properties} schemaValue={baseInfo} />
              </View>
            </View>
          );
        })}
      </ScrollView>
      {/* 操作栏 */}
      <ActionBar detail={baseInfo} invoiceId={invoiceId} tenantCustomerId={tenantCustomerId} />
    </View>
  );
};

export default Component;
