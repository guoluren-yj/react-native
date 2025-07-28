import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { queryTenantCustomerInvoiceByTenantCustomerId } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import InvoiceInformationCard from './invoiceInformation-card';

import styles from './index.module.scss';

type Props = {
  detail: any;
  tenantCustomerId: string;
};
const Component: React.FC<Props> = (props) => {
  const { detail, tenantCustomerId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [list, setList] = useState<any>([]);

  // 加载页面数据
  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryTenantCustomerInvoiceByTenantCustomerId({
        tenantCustomerId: detail.id,
        pageIndex: 1,
        pageSize: 99999
      });
      setList(res?.data || []);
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
      const res = await queryTenantFieldsByBlock({ moduleCode: 1200000, isDetail: 1, blockCode: 1206000 });
      const blockToSchemaArr = blockToSchema(res.data.records, 'listItem') || [];

      // 处理需要展示的区块
      const newSchema = [
        ...blockToSchemaArr.map((item: any) => {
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
            {list.map((item: any, key: any) => {
              const formatValue: any = {};
              Object.keys(item).forEach((keys: string) => {
                formatValue[camelToSnake(keys)] = item[keys];
              });
              return (
                <View key={key} className='mb-10'>
                  <InvoiceInformationCard
                    schemaValue={formatValue}
                    onClick={() => {
                      Taro.navigateTo({
                        url: `/pages/client/detail/secondlevel/invoice-detail/index?invoiceId=${item.id}&tenantCustomerId=${tenantCustomerId}`
                      });
                    }}
                  />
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
