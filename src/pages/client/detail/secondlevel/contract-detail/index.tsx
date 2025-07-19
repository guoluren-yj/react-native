import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';
import MissionCard from '@/pages/client/detail/components/mission-log/mission-card';

import ActionBar from './actionBar';

import styles from './index.module.scss';

type PageProps = {
  moduleCode: string;
};
const Component = () => {
  const pageRouter = useRouter<PageProps>();
  const { moduleCode } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1209000,
      // 需要新增的字段
      feild: [
        {
          name: 'searchUserIds144',
          title: '关联业务',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'searchUserIds133',
          title: '负责人员',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'searchUserIds111',
          title: '创建人',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'searchUserIds122',
          title: '创建时间',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        }
      ],
      // 需要被筛选掉的字段名
      filterFeild: [],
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
      const res = await queryTenantFieldsByBlock({ moduleCode: Number(moduleCode), isDetail: 1, blockCode: 1207000 });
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
    <View className={`${styles['page']} page-container`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <View className='mb-10'>
              <SchemaView
                schema={schemaItem?.properties}
                schemaValue={{
                  searchUserIds: '123',
                  groupCodes: '456'
                }}
              />
            </View>
          </View>
        );
      })}
      {/* 操作栏 */}
      <ActionBar />
    </View>
  );
};

export default Component;
