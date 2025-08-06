import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { blockToSchema } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { queryTenantCustomerContractPage } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CardTitle from '@/components/card-title';
import Empty from '@/components/empty';

import ContactCard from './contact-card';

import styles from './index.module.scss';

type Props = {
  moduleCode: number;
  detail: any;
};
const Component: React.FC<Props> = (props) => {
  const { t } = useTranslation(['client', 'common']);
  const { moduleCode, detail } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [list, setList] = useState<API.Client.QueryDetailRow[]>([]);

  // 加载页面数据
  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryTenantCustomerContractPage({
        tenantCustomerId: detail.id,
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
        blockCode: 1207000,
        isEnableBlock: 1,
        isEnable: 1
      });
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
                        url: `/pages/client/detail/secondlevel/contract-detail/index?contactsId=${item.id}&id=${detail.id}`
                      });
                    }}
                  >
                    <ContactCard schemaValue={formatValue} />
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
