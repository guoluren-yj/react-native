import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, formatSchemaToValue } from '@/utils/schema';

import { addCustomerContact, editCustomerContact } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 发票区块 */
const CREATE_BLOCK = '1203000';

type PageProps = {
  /** 联系人id */
  contactId: string;
  /** 客户id */
  tenantCustomerId: string;
  /** 默认值 */
  defaultValue: any;
};

const Page: React.FC = () => {
  const pageRouter = useRouter<PageProps>();
  const { contactId, defaultValue, tenantCustomerId } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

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
      const newSchema: API.Common.SchemaConfig[] = blockToSchema(res.data.records, 'form');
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
        hideBlock
        onChange={handleSubmit}
        defaultValue={{ ...(defaultValue ? JSON.parse(defaultValue) : {}) }}
      ></SchemaForm>
    </View>
  );
};

export default Page;
