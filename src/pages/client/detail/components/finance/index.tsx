import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import InvoiceInformation from './invoiceInformation';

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
      blockCode: 1204000,
      // 需要新增的字段
      feild: [
        {
          name: 'searchUserIds122',
          title: '录入时间',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        }
      ]
    },
    {
      // 对应区块的name
      blockCode: 1205000,
      // 需要新增的字段
      feild: [
        {
          name: 'searchUserIds12211',
          title: '电话',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'searchUserIds122',
          title: '录入时间',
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
      const res1 = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1204000 });
      const res2 = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1205000 });

      const blockToSchemaArr = blockToSchema([...res1.data.records, ...res2.data.records], 'listItem') || [];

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
          <View key={idx} style={{ paddingBottom: pxTransformNumber(40) }}>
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
      <InvoiceInformation moduleCode={moduleCode} />
    </View>
  );
};

export default Component;
