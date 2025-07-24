import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, flatSchema } from '@/utils/schema';

import { addCustomerContact, editCustomerContact } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  id: string; // 联系人id
  tenantCustomerId: string; // 客户id
  defaultValue: any;
};

const Page: React.FC = () => {
  const pageRouter = useRouter<PageProps>();
  const { id, defaultValue, tenantCustomerId } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: 1203000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const newSchema: API.Common.SchemaConfig[] = [
        ...flatSchema(filterEmptyBlock(blockToSchema(res.data.records, 'form', true)))
      ];

      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (res: any) => {
    console.log(res, 222222222);
    const params = {
      tenantCustomerId: tenantCustomerId,
      id: id,
      ...res,
      roleType: res.role_type && res.role_type[0].dataKey
    };
    if (id) {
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
        onChange={handleSubmit}
        defaultValue={{ ...(defaultValue ? JSON.parse(defaultValue) : {}) }}
      ></SchemaForm>
    </View>
  );
};

export default Page;
