import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import InvoiceInformationCard from './invoiceInformation-card';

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
      blockCode: 1209000,
      // 需要新增的字段
      feild: [
        {
          name: 'searchUserIds1',
          title: '自定义字段',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        }
      ],
      // 需要被筛选掉的字段名
      filterFeild: ['task_status', 'task_content', 'follow_time'],
      // 如果配置没有返回，则填充需要隐藏的字段名
      fillFeild: []
    }
  ];

  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1206000 });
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
            <CardTitle text={schemaItem.title} noPt />
            {[1, 2, 3].map((item, key) => {
              return (
                <View
                  key={key}
                  className='mb-10'
                  onClick={() => {
                    console.log(moduleCode);
                    Taro.navigateTo({
                      url: `/pages/client/detail/secondlevel/invoice-detail/index?moduleCode=${moduleCode}`
                    });
                  }}
                >
                  <InvoiceInformationCard
                    moduleCode={moduleCode}
                    fillFeild={customSchemaFeild[0].fillFeild}
                    schemaValue={{
                      task_status: '到访',
                      task_content: '客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等',
                      follow_time: '2025.12.12 12:12:12',
                      task_name: '杨景'
                    }}
                  />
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
      })}
    </View>
  );
};

export default Component;
