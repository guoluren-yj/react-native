import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';
import { camelToSnake, pxTransformNumber } from '@/utils/tools';

import { queryCustomerAppInfo } from '@/services/client';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type Props = {
  detail: any;
};
const Component: React.FC<Props> = (props) => {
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
      Taro.showLoading({ title: '加载中...', mask: true });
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
          title: '应用信息',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'appCount',
              title: '开通平台应用数量',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'superAdminName',
              title: '超管姓名',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'superAdminPhone',
              title: '超管手机号',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'superAdminEmail',
              title: '电子邮箱',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'createDate',
              title: '创建时间',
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
