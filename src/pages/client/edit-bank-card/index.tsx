import { View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import {
  blockToSchema,
  extJsonToObject,
  filterEmptyBlock,
  formatSchemaToValue,
  formatValueToSchema
} from '@/utils/schema';

import { queryTenantBankByTenantCustomerId, saveOrUpdateTenantCustomerBank } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  tenantCustomerId: string; // 客户id
  tenantCustomerName: string; // 客户名称
};

const Page: React.FC = () => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { tenantCustomerId, tenantCustomerName } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [baseInfo, setBaseInfo] = useState<any>({});
  const detailId = useRef<any>(null);

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.editBankCard')
    });
  }, []);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载详情 */
  const loadDetail = async (newSchema: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryTenantBankByTenantCustomerId({ tenantCustomerId: tenantCustomerId });
      if (!res?.data?.id) {
        return;
      }
      const result: any = res?.data ?? {};
      const newValue = formatValueToSchema(
        newSchema,
        {
          '1204000': { ...result, ...extJsonToObject(result?.extJson) }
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
    const formatSchemaToValueObj = formatSchemaToValue(schema, res, []) || {};

    const FIXED_FIELD: any[] = [];
    const extJson = formatSchemaToValue(schema, res, FIXED_FIELD);

    const params = {
      tenantCustomerId: tenantCustomerId,
      id: detailId.current || '',
      ...formatSchemaToValueObj.bankCard,
      extJson: extJson?.bankCard?.extJson
    };
    // 编辑
    await saveOrUpdateTenantCustomerBank(params);
    Taro.showToast({
      title: t('common:message.actionSuccess'),
      icon: 'none',
      duration: 1500,
      mask: true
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
