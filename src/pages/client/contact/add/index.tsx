import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, flatSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {};

const Page: React.FC = () => {
  const pageRouter = useRouter<PageProps>();
  const {} = pageRouter.params;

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
        ...flatSchema(filterEmptyBlock(blockToSchema(res.data.records, 'form')))
      ];

      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = (res: any) => {
    console.log(res, 222222222);
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
