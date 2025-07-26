import { Button } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { PKS_CLUE_CLIENT } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import {
  blockToSchema,
  formatSchemaToValue,
  formatValueToSchema,
  getApiFieldByBlockCode,
  mergeSchema
} from '@/utils/schema';
import { getExtFromPathParam, getTextByDict, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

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
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { tenantCustomerId = '', invoiceId = '' } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<any>({});

  const mergeSchemaConfig: any = [
    {
      blockCode: 1206000,
      editFeild: [
        {
          name: '1206000,handled_by_id',
          'x-component-props': {
            metaType: 'url',
            metaValue: '/employee/pages',
            placeholder: '请选择',
            selectMode: 'jump',
            selectConfig: {
              title: '选择人员',
              url: '/employee/pages',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1206000,handled_by_id'
            }
          }
        }
      ],
      pushFeild: [
        {
          name: '1206000,attachmentVOList',
          title: '发票附件',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Upload'
        }
      ]
    }
  ];

  useLoad(() => {
    getSchemaConfig();
  });

  useEffect(() => {
    if (invoiceId && schema && fullDict) {
      Taro.setNavigationBarTitle({
        title: '编辑发票'
      });
      loadDetail(schema);
    }
  }, [schema, invoiceId, fullDict]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await getTenantCustomerInvoiceDetail({ id: invoiceId });
      const result: any = res?.data ?? {};
      const values: any = {};
      CREATE_BLOCK.split(',').forEach((item) => {
        values[item] = result[getApiFieldByBlockCode(item)] ?? {};
      });
      const newValue = formatValueToSchema(schemaConfig, values, fullDict);
      setFormValue(newValue);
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
        id: invoiceId ?? '',
        tenantCustomerId: tenantCustomerId,
        ...invoice,
        handledById: invoice?.handledById?.personId,
        handledByName: invoice?.handledById?.personName
      };
      await saveOrUpdateTenantCustomerInvoice(params);
      Taro.showToast({
        title: '保存成功',
        icon: 'none'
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
