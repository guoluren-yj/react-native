import { View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, extJsonToObject, formatSchemaToValue, formatValueToSchema, mergeSchema } from '@/utils/schema';

import { getTenantCustomerInvoiceDetail, saveOrUpdateTenantCustomerInvoice } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 发票区块 */
const CREATE_BLOCK = '1206000';
/** 固定字段 */
const FIXED_FIELD = ['1206000,attachmentVOList'];

type PageProps = {
  /** 客户详情id */
  tenantCustomerId: string;
  /** 编辑时传发票id */
  invoiceId?: string;
};

const Page: React.FC = () => {
  const { t } = useTranslation(['client', 'common']);
  const user = useSelector((state: RootState) => state.user);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { tenantCustomerId = '', invoiceId } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<any>({});

  const mergeSchemaConfig: any = [
    {
      blockCode: 1206000,
      editFeild: [
        {
          name: '1206000,handled_by_id',
          isSystem: 1,
          'x-component-props': {
            metaType: 'url',
            metaValue: '/tenant/getTenantEmployee',
            selectMode: 'jump',
            selectConfig: {
              title: t('common:navigatorTopText.seletePerson'),
              url: '/tenant/getTenantEmployee',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1206000,handled_by_id'
            }
          }
        }
      ],
      pushFeild: [
        {
          name: '1206000,attachmentVOList',
          isSystem: 1,
          title: t('client.clientDetail.invoice.invoiceAttachment'),
          'x-decorator': 'FormItem',
          'x-component': 'Upload',
          'x-component-props': {
            max: 1,
            fileTypeKey: 'fileTypeDesc',
            isFile: true
          },
          'x-validator': [
            {
              required: true,
              message: t('client.clientDetail.invoice.invoiceAttachmentPlaceholder')
            }
          ]
        }
      ]
    }
  ];

  useLoad(() => {
    if (!invoiceId) {
      setFormValue({
        '1206000,handled_by_id': [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }]
      });
    }
    getSchemaConfig();
  });

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.addInvoice')
    });
  }, []);

  useEffect(() => {
    if (invoiceId && schema && fullDict) {
      Taro.setNavigationBarTitle({
        title: t('client.clientDetail.invoice.editInvoice')
      });
      if (schema?.length > 0) {
        loadDetail(schema);
      }
    }
  }, [schema, invoiceId, fullDict]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await getTenantCustomerInvoiceDetail({ id: invoiceId ?? '' });
      const result: any = res?.data ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1206000': { ...result, ...extJsonToObject(result?.extJson) }
        },
        fullDict
      );
      setFormValue({
        ...newValue,
        '1206000,handled_by_id': [{ dataKey: result?.handledById, dataValue: result?.handledByIdValue }],
        '1206000,attachmentVOList': newValue['1206000,attachment_list'],
        '1206000,amount': `${newValue['1206000,amount']}`
      });
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  /** 加载配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: CREATE_BLOCK,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const newSchema: API.Common.SchemaConfig[] = mergeSchema(
        blockToSchema(res.data.records, 'form'),
        mergeSchemaConfig
      );

      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const { invoice } = formatSchemaToValue(schema, result, FIXED_FIELD);

      const params: any = {
        id: invoiceId ?? null,
        tenantCustomerId: tenantCustomerId,
        ...invoice,
        handledById: invoice?.handledById?.personId,
        handledByIdValue: invoice?.handledById?.personName
      };

      Taro.showLoading({
        title: t('common:message.loading'),
        mask: true
      });

      await saveOrUpdateTenantCustomerInvoice(params);
      Taro.hideLoading();
      Taro.showToast({
        title: t('common:message.actionSuccess'),
        icon: 'none',
        mask: true
      });
      setTimeout(() => {
        Taro.navigateBack();
      }, 1500);
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm hideBlock defaultValue={formValue} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
