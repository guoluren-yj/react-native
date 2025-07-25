import type { RootState } from '@/store';
import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { blockToSchema, filterEmptyBlock, flatSchema, formatSchemaToValue, formatValueToSchema } from '@/utils/schema';
import { camelToSnake, pxTransformNumber } from '@/utils/tools';

import { queryTenantBankByTenantCustomerId, saveOrUpdateTenantCustomerBank } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  tenantCustomerId: string; // 客户id
  tenantCustomerName: string; // 客户名称
};

const Page: React.FC = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { tenantCustomerId, tenantCustomerName } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [baseInfo, setBaseInfo] = useState<any>({});
  const detailId = useRef<any>(null);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载详情 */
  const loadDetail = async (newSchema: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryTenantBankByTenantCustomerId({ tenantCustomerId: tenantCustomerId });
      if (!res?.data?.id) {
        return;
      }
      const result: any = res?.data ?? {};
      console.log('result', result, newSchema);
      const formatValue: any = {};
      Object.keys(result).forEach((key) => {
        formatValue[camelToSnake(key)] = result[key];
      });

      const newValue = formatValueToSchema(
        newSchema,
        {
          '1204000': formatValue ?? {}
        },
        fullDict
      );
      detailId.current = result?.id;
      setBaseInfo(newValue);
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
        blockCode: 1204000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const newSchema: API.Common.SchemaConfig[] = [...filterEmptyBlock(blockToSchema(res.data.records, 'form'))];
      loadDetail(newSchema);
      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (res: any) => {
    console.log(schema);
    const formatSchemaToValueObj = formatSchemaToValue(schema, res, []) || {};
    console.log('formatSchemaToValueObj', formatSchemaToValueObj);
    const params = {
      tenantCustomerId: tenantCustomerId,
      id: detailId.current || '',
      ...formatSchemaToValueObj.bankCard
    };
    // 编辑
    console.log('params', params);
    await saveOrUpdateTenantCustomerBank(params);
    Taro.showToast({
      title: '操作成功',
      icon: 'none',
      duration: 1500
    });
    setTimeout(() => {
      Taro.navigateBack();
    }, 1500);
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm
        schema={schema}
        onChange={handleSubmit}
        defaultValue={{ '1204000,party_name': tenantCustomerName, ...baseInfo }}
      ></SchemaForm>
    </View>
  );
};

export default Page;
