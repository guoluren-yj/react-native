import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type Props = {
  moduleCode: number;
};
const Component: React.FC<Props> = (props) => {
  const { moduleCode } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1201000,
      // 需要新增的字段
      feild: [
        {
          name: 'searchUserIds1',
          title: '自定义字段',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        }
      ]
    }
  ];

  // 新增自定义系统区块
  const newBlock: API.Common.SchemaConfig[] = [
    {
      name: 'belonger',
      title: '系统信息',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: [
        {
          name: 'searchUserIds',
          title: '系统编号',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'groupCodes',
          title: '创建人员',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        }
      ]
    }
  ];

  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1201000 });
      const blockToSchemaArr = blockToSchema(res.data.records, 'listItem') || [];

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
        }),
        ...newBlock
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
            <CardTitle text={schemaItem.title} noPt />
            <SchemaView
              schema={schemaItem?.properties}
              schemaValue={{
                searchUserIds: '123',
                groupCodes: '456'
              }}
            />
          </View>
        );
      })}
    </View>
  );
};

export default Component;
