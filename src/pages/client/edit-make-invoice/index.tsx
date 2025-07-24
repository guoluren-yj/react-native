import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, flatSchema } from '@/utils/schema';
import { snakeToCamel } from '@/utils/tools';

import { saveOrUpdateTenantCustomerInvoiceConfig } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  id: string; // 联系人id
  tenantCustomerId: string; // 客户id
};

const Page: React.FC = () => {
  const pageRouter = useRouter<PageProps>();
  const { id, tenantCustomerId } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: 1205000,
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
    const params = {
      tenantCustomerId: tenantCustomerId,
      id: id,
      ...res
    };
    // 编辑联系人
    console.log('params', params);
    let values = {};
    // for (let index = 0; index < array.length; index++) {
    //   const element = array[index];

    // }
    await saveOrUpdateTenantCustomerInvoiceConfig();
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
      <SchemaForm schema={schema} onChange={handleSubmit} defaultValue={{}}></SchemaForm>
    </View>
  );
};

export default Page;
