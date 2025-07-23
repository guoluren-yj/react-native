import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { formatToMinute, isValidDate } from '@/utils/date-util';
import { blockToSchema } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { queryDetail } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type ComponentProps = {
  detailId: string;
};
const Component: React.FC<ComponentProps> = (props) => {
  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [values, setValues] = useState<API.Clue.QueryDetailRow>({});

  useEffect(() => {
    if (detailId != null) {
      loadDetail();
    }
  }, [detailId]);

  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryDetail({ id: detailId });
      const result: any = res?.data?.extra ?? {};
      const formatValue: any = {};
      const tiemField = ['createTime', 'lastFollowTime', 'nextFollowTime', 'updateTime'];
      Object.keys(result).forEach((key) => {
        formatValue[camelToSnake(key)] = tiemField.includes(key) ? formatToMinute(result[key]) : result[key];
      });
      setValues(formatValue);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [];

  // 新增自定义系统区块
  const newBlock: API.Common.SchemaConfig[] = [
    {
      name: 'system',
      title: '系统信息',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: [
        {
          name: 'id',
          title: '系统编号',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'create_name',
          title: '创建人员',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'follow_up_name',
          title: '当前归属人',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'create_time',
          title: '创建时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: 'update_time',
          title: '更新时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: 'last_follow_time',
          title: '最后跟进',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: 'next_follow_time',
          title: '下次跟进',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        }
      ]
    }
  ];

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode: 1100000, isDetail: 1, blockCode: '1101000,1102000' });
      const blockToSchemaArr = blockToSchema(res.data.records, 'listItem', true) || [];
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
            <SchemaView schema={schemaItem?.properties} schemaValue={values} />
          </View>
        );
      })}
    </View>
  );
};

export default Component;
