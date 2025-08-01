import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, formatValueToSchema, getApiFieldByBlockCode, mergeSchema } from '@/utils/schema';
import { camelToSnake, pxTransformNumber } from '@/utils/tools';

import { queryDetail } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type ComponentProps = {
  detailId: string;
};
const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<API.Clue.QueryDetailRow>({});

  /** 回显区块 */
  const VIEW_BLOCK = '1101000,1102000';

  const mergeSchemaConfig: any = [];

  useEffect(() => {
    getSchemaConfig();
  }, []);

  useEffect(() => {
    if (detailId && schema?.length && fullDict) {
      loadDetail(schema);
    }
  }, [schema, detailId, fullDict]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryDetail({ id: detailId });
      const result: any = res?.data?.extra ?? {};
      const values: any = {};
      VIEW_BLOCK.split(',').forEach((item) => {
        values[item] = result[getApiFieldByBlockCode(item)] ?? {};
      });
      const newValue = formatValueToSchema(schemaConfig, values, fullDict);
      setFormValue(newValue);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  /** 固定Schema配置 */
  const fixedSchema: API.Common.SchemaConfig[] = [
    {
      name: 'system',
      title: '系统信息',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: [
        {
          name: '1101000,id',
          title: '系统编号',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: '1101000,create_name',
          title: '创建人员',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: '1101000,former_follow_up_name',
          title: '前归属人',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: '1101000,create_time',
          title: '创建时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1101000,update_time',
          title: '更新时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1101000,last_follow_time',
          title: '最后跟进',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1101000,next_follow_time',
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
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: VIEW_BLOCK,
        isDetail: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const newSchema: API.Common.SchemaConfig[] =
        mergeSchema(blockToSchema(res.data.records, 'listItem'), mergeSchemaConfig) ?? [];

      setSchema([...newSchema, ...fixedSchema]);
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem) => {
        return (
          <View
            key={schemaItem.name}
            style={{
              paddingBottom: pxTransformNumber(40)
            }}
          >
            <CardTitle text={schemaItem.title} noPt />
            <SchemaView schema={schemaItem?.properties || []} schemaValue={formValue} />
          </View>
        );
      })}
    </View>
  );
};

export default Component;
