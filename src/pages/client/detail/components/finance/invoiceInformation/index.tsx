import { View } from '@tarojs/components';
import Taro, { useDidHide, useDidShow } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { blockToSchema } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { queryTenantCustomerInvoiceByTenantCustomerId } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CardTitle from '@/components/card-title';
import Empty from '@/components/empty';

import InvoiceInformationCard from './invoiceInformation-card';

import styles from './index.module.scss';

type Props = {
  detail: any;
  tenantCustomerId: string;
};
const Component: React.FC<Props> = (props) => {
  const { t } = useTranslation(['client', 'common']);
  const { detail, tenantCustomerId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [list, setList] = useState<any>([]);

  // 加载页面数据
  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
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

  useDidHide(() => {
    setList([]);
  });

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any) => {
        return (
          <View key={schemaItem.title}>
            <CardTitle text={schemaItem.title} noPt />
            {[...list]?.map((item: any) => {
              const formatValue: any = {};
              Object.keys(item).forEach((keys: string) => {
                formatValue[camelToSnake(keys)] = item[keys];
              });
              return (
                <View key={item.id} className='mb-10'>
                  <TouchableOpacityIcon
                    onPress={() => {
                      Taro.navigateTo({
                        url: `/pages/client/detail/secondlevel/invoice-detail/index?invoiceId=${item.id}&tenantCustomerId=${tenantCustomerId}`
                      });
                    }}
                  >
                    <InvoiceInformationCard schemaValue={formatValue} />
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
