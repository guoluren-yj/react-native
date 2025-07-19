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

  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      // 新增自定义系统区块
      const newBlock: API.Common.SchemaConfig[] = [
        {
          name: 'belonger',
          title: '应用信息',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'searchUserIds3',
              title: '开通平台应用数量',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'groupCodes2',
              title: '超管姓名',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'groupCodes1',
              title: '超管手机号',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'groupCodes1',
              title: '电子邮箱',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            },
            {
              name: 'groupCodes1',
              title: '创建时间',
              'x-decorator': 'FormItem',
              'x-component': 'Input'
            }
          ]
        }
      ];
      setSchema(newBlock);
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
