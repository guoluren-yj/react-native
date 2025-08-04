import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { queryCustomerAppInfo } from '@/services/client';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type Props = {
  detail: any;
};
const Component: React.FC<Props> = (props) => {
  const { t } = useTranslation(['client', 'common']);
  const { detail } = props;

  const [baseInfo, setBaseInfo] = useState<API.Client.QueryDetailRow>({});
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息

  useEffect(() => {
    getSchemaConfig();
    loadDetail();
  }, []);

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryCustomerAppInfo({ id: detail?.id });
      const result: any = res?.data ?? {};
      setBaseInfo(result);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      // 新增自定义系统区块
      const newBlock: API.Common.SchemaConfig[] = [
        {
          name: 'belonger',
          title: t('client.clientDetail.applicationMessage.title'),
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'appCount',
              title: t('client.clientDetail.applicationMessage.appCount'),
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'superAdminName',
              title: t('client.clientDetail.applicationMessage.superAdminName'),
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'superAdminPhone',
              title: t('client.clientDetail.applicationMessage.superAdminPhone'),
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'superAdminEmail',
              title: t('client.clientDetail.applicationMessage.superAdminEmail'),
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'createDate',
              title: t('client.clientDetail.applicationMessage.createDate'),
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            }
          ]
        }
      ];
      setSchema(newBlock);
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <CardTitle text={schemaItem.title} noPt />
            <SchemaView schema={schemaItem?.properties} schemaValue={baseInfo} />
          </View>
        );
      })}
    </View>
  );
};

export default Component;
