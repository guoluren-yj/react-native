import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, extJsonToObject, formatSchemaToValue, formatValueToSchema, mergeSchema } from '@/utils/schema';

import { addCustomerContact, editCustomerContact, queryCustomerContactDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 联系人区块 */
const CREATE_BLOCK = '1203000';

type PageProps = {
  /** 联系人id */
  contactId: string;
  /** 客户id */
  tenantCustomerId: string;
  /** 默认值 */
  defaultValue: any;
};

const mergeSchemaConfig: any = [
  {
    blockCode: 1203000,
    filterFeild: ['1203000,is_primary'],
    unshiftFeild: [],
    editFeild: [],
    pushFeild: []
  }
];

const Page: React.FC = () => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { contactId, defaultValue, tenantCustomerId } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<any>({});

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.addContact')
    });
  }, []);

  useLoad(() => {
    getSchemaConfig();
  });

  useEffect(() => {
    if (contactId && schema?.length && fullDict) {
      Taro.setNavigationBarTitle({
        title: t('client.contactAdd.editContact')
      });
      loadDetail(schema);
    }
  }, [schema, contactId, fullDict]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryCustomerContactDetail({ id: contactId });
      const result: any = res?.data ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1203000': { ...result, ...extJsonToObject(result?.extJson) },
          '1201000': { companyName: result?.companyName }
        },
        fullDict
      );

      setFormValue({
        '1201000,company_name': result?.companyName,
        ...newValue,
        '1203000,contracting_party_id': [
          { dataKey: result?.contractingPartyId, dataValue: result?.contractingPartyIdValue }
        ]
      });
    } catch (error) {
      console.info(error);
    } finally {
      setTimeout(() => {
        Taro.hideLoading();
      }, 500);
    }
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: CREATE_BLOCK,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const newSchema: API.Common.SchemaConfig[] =
        mergeSchema(blockToSchema(res.data.records, 'form'), mergeSchemaConfig) ?? [];
      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (res: any) => {
    const contactValue = formatSchemaToValue(schema, res)?.addCustomerContactVo ?? {};
    const params = {
      tenantCustomerId: tenantCustomerId,
      id: contactId,
      ...contactValue
    };
    if (contactId) {
      // 编辑联系人
      await editCustomerContact(params);
    } else {
      // 根据客户tenantCustomerId添加客户联系人
      await addCustomerContact(params);
    }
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
      <SchemaForm schema={schema} hideBlock onChange={handleSubmit} defaultValue={formValue}></SchemaForm>
    </View>
  );
};

export default Page;
