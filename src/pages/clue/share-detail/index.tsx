import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema, filterEmptyBlock, getFieldSchemaMap } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type PageProps = {
  moduleCode: string;
};
const Page = () => {
  const pageRouter = useRouter<PageProps>();
  const { moduleCode } = pageRouter.params;

  const [values, setValues] = useState<API.Clue.QueryDetailRow>({});
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useEffect(() => {
    getSchemaConfig();
  }, []);

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [];

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        isDetail: 1,
        isEnableBlock: 1,
        isEnable: 1,
        blockCode: '1201000,1202000,1203000'
      });

      const blockToSchemaArr = filterEmptyBlock(blockToSchema(res.data.records, 'listItem'));

      // 处理需要展示的区块
      const newSchema = [
        ...blockToSchemaArr.map((item: any, index) => {
          // 筛选需要过滤的字段
          const obj = customSchemaFeild.find((feild: any) => feild.blockCode === item.name);
          if (obj) {
            return {
              ...item,
              properties: [
                ...(blockToSchemaArr[index].properties?.filter((feild: any) => {
                  return obj?.filterFeild ? !obj?.filterFeild?.includes(feild.name) : true;
                }) || []),
                // 新增区块里面的自定义字段
                ...obj?.feild
              ]
            };
          }
          return item;
        })
      ];

      setSchema(newSchema);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <View className='mb-10'>
              <SchemaView schema={schemaItem?.properties} schemaValue={values} />
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default Page;
