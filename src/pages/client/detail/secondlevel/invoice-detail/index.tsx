import { RootState } from '@/store';
import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

import { blockToSchema, filterEmptyBlock } from '@/utils/schema';

import { getTenantCustomerInvoiceDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaFilter from '@/components/schema-filter';
import SchemaView from '@/components/schema-view';

import ActionBar from './actionBar';

import styles from './index.module.scss';

type PageProps = {
  id: string; // 任务id
};
const Component = () => {
  const pageRouter = useRouter<PageProps>();
  const { id } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [schemaValue, setSchemaValue] = useState<any>({});
  const formRef = useRef<any>(null);

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1206000,
      // 需要新增的字段
      feild: [
        {
          name: 'createTime',
          title: '创建时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: 'createName',
          title: '发票文件',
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
    isEdit ? getEditSchemaConfig() : getSchemaConfig();
  }, [isEdit]);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      Taro.showLoading({
        title: '加载中..'
      });
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        isDetail: 1,
        blockCode: 1206000
      });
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
      getDetail();
    } catch (error) {
      console.log(error);
    } finally {
      Taro.hideLoading();
    }
  };

  const getDetail = async () => {
    const taskRes = await getTenantCustomerInvoiceDetail({ id: id });
    if (taskRes.result === 0) {
      // setTaskInfo(taskRes.data?.extra);
      // setSchemaValue({
      //   ...taskRes.data?.extra,
      // });
    }
  };

  const actionType = (type: number) => {
    switch (type) {
      case 1:
        {
          setIsEdit(true);
        }
        break;
      case 2:
        {
          getDetail();
        }
        break;

      default:
        break;
    }
  };

  /** 加载页面配置 */
  const getEditSchemaConfig = async () => {
    setSchema([
      {
        blockName: '任务',
        isSystem: 1,
        name: 'followContent',
        title: '任务内容',
        'x-decorator': 'FormItem',
        'x-decorator-props': {},
        'x-component': 'Input.TextArea',
        'x-component-props': {
          maxLength: 500
        },
        'x-validator': [],
        'x-index': 0
      },
      {
        blockName: '任务',
        isSystem: 1,
        name: 'followTime',
        title: '跟进时间',
        'x-decorator': 'FormItem',
        'x-decorator-props': {},
        'x-component': 'DatePicker.Time',
        'x-component-props': {},
        'x-validator': [],
        'x-index': 0
      }
    ]);
  };

  return (
    <View className={`${styles['page']} page-container`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <View className='mb-10'>
              <SchemaView schema={schemaItem?.properties} schemaValue={schemaValue} />
            </View>
          </View>
        );
      })}

      {/* 操作栏 */}
      <ActionBar info={{}} />
    </View>
  );
};

export default Component;
