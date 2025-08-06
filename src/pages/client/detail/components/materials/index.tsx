import { View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { blockToSchema } from '@/utils/schema';
import { camelToSnake, pxTransformNumber } from '@/utils/tools';

import { queryTenantCustomerInfoDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type Props = {
  moduleCode: number;
  detail: any;
};
const Component: React.FC<Props> = (props) => {
  const { t } = useTranslation(['client', 'common']);
  const { moduleCode, detail } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [baseInfo, setBaseInfo] = useState<API.Client.QueryDetailRow>({});
  const [sysInfo, setSysInfo] = useState<API.Client.QueryDetailRow>({});

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1202000,
      // 需要新增的字段
      feild: [
        {
          name: 'region',
          title: t('client.clientDetail.materials.region'),
          type: 'Array<string | number>',
          isSystem: 1,
          'x-decorator': 'FormItem',
          'x-component': 'Select.Single',
          'x-index': 2
        }
      ]
    }
  ];

  // 新增自定义系统区块
  const newBlock: API.Common.SchemaConfig[] = [
    {
      name: 'belonger',
      title: t('client.clientDetail.materials.systemInfo'),
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: [
        {
          name: 'id',
          title: t('client.clientDetail.materials.systemId'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'createName',
          title: t('client.clientDetail.materials.createName'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'lastPrincial',
          title: t('client.clientDetail.materials.lastPrincial'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'createTime',
          title: t('client.clientDetail.materials.createTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: 'updateTime',
          title: t('client.clientDetail.materials.updateTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: 'lastFollowTime',
          title: t('client.clientDetail.materials.lastFollowTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        },
        {
          name: 'nextFollowTime',
          title: t('client.clientDetail.materials.nextFollowTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        }
      ]
    }
  ];

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryTenantCustomerInfoDetail({ id: detail?.id });
      const result: any = res?.data ?? {};
      const formatBaseInfo: any = {};
      const obj: any = {};
      // 基础信息
      Object.keys(result.baseInfo).forEach((key) => {
        formatBaseInfo[camelToSnake(key)] = result.baseInfo[key];
      });
      JSON.parse(result?.baseInfo?.extJson)?.forEach((item: any) => {
        obj[item.fieldCode] = item.fieldValue;
      });
      // 附加信息
      Object.keys(result.addInfo).forEach((key) => {
        formatBaseInfo[camelToSnake(key)] = result.addInfo[key];
      });
      JSON.parse(result?.addInfo?.extJson)?.forEach((item: any) => {
        obj[item.fieldCode] = item.fieldValue;
      });
      const values = { ...formatBaseInfo, ...obj };
      values.region = values.city_name ? `${values.city_name} - ${values.district_name}` : '-';
      values.related_customer_id = values.related_customer_name;
      setBaseInfo(values);
      setSysInfo(result.sysInfo);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  useEffect(() => {
    getSchemaConfig();
    loadDetail();
  }, []);

  useDidShow(() => {
    loadDetail();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode,
        isDetail: 1,
        blockCode: '1201000,1202000',
        isEnableBlock: 1,
        isEnable: 1
      });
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
                // 新增区块里面的自定义字段
                ...obj?.feild,
                ...(blockToSchemaArr[index].properties?.filter((feild: any) => {
                  return obj?.filterFeild ? !obj?.filterFeild?.includes(feild.name) : true;
                }) || [])
              ]
            };
          }
          return item;
        }),
        ...newBlock
      ];

      setSchema(newSchema);
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View
            key={idx}
            style={{
              paddingBottom: pxTransformNumber(40)
            }}
          >
            <CardTitle text={schemaItem.title} noPt />
            <SchemaView schema={[...(schemaItem?.properties || [])]} schemaValue={{ ...baseInfo, ...sysInfo }} />
          </View>
        );
      })}
    </View>
  );
};

export default Component;
