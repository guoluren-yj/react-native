import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useLoad } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation(['clue', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<API.Clue.QueryDetailRow>({});
  const isFirstOver = useRef(false);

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

  useDidShow(() => {
    if (isFirstOver.current) {
      getSchemaConfig();
      loadDetail(schema);
    }
  });

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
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
      isFirstOver.current = true;
      Taro.hideLoading();
    }
  };

  /** 固定Schema配置 */
  const fixedSchema: API.Common.SchemaConfig[] = [
    {
      name: 'system',
      title: t('manage.detail.materials.system.title'),
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: [
        {
          name: '1101000,id',
          title: t('manage.detail.materials.system.id'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: '1101000,create_name',
          title: t('manage.detail.materials.system.createName'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: '1101000,former_follow_up_name',
          title: t('manage.detail.materials.system.formerFollowUpName'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: '1101000,create_time',
          title: t('manage.detail.materials.system.createTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1101000,update_time',
          title: t('manage.detail.materials.system.updateTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1101000,last_follow_time',
          title: t('manage.detail.materials.system.lastFollowTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: '1101000,next_follow_time',
          title: t('manage.detail.materials.system.nextFollowTime'),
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
    <View className={`${styles['component']}`}>
      {schema.map?.((schemaItem, schemaIndex) => {
        return (
          <View key={schemaItem.name}>
            <CardTitle text={schemaItem.title} noPt={schemaIndex === 0 ? true : false} />
            <SchemaView schema={schemaItem?.properties || []} schemaValue={formValue} />
          </View>
        );
      })}
    </View>
  );
};

export default Component;
