import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import {
  blockToSchema,
  extJsonToObject,
  formatSchemaToValue,
  formatValueToSchema,
  getApiFieldByBlockCode,
  mergeSchema
} from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryCustomerContractDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';
import MissionCard from '@/pages/client/detail/components/mission-log/mission-card';

import ActionBar from './actionBar';

import styles from './index.module.scss';

type PageProps = {
  id: any; // 客户Id
  contactsId: string; // 联系人Id
};
const Component = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { id, contactsId } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [baseInfo, setBaseInfo] = useState<API.Client.QueryDetailRow>({});

  const mergeSchemaConfig: any = [
    {
      blockCode: 1207000,
      editFeild: [
        {
          name: '1207000,contracting_party_id',
          'x-component-props': {
            metaType: 'url',
            metaValue: '/companyOrg/queryPage/relevanceCompany',
            placeholder: '请选择',
            selectMode: 'jump',
            selectConfig: {
              title: '选择签约主体',
              url: '/companyOrg/queryPage/relevanceCompany',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1207000,contracting_party_id',
              customHost: 'MossGroup',
              customService: 'MossUserCenter',
              searchKey: 'companyName',
              dataKey: 'memberCid',
              dataValue: 'name',
              params: {
                orgCid: '288572',
                orgId: '114'
              }
            }
          }
        }
      ],
      pushFeild: [
        {
          name: '1207000,contract_status',
          title: '合同状态',
          'x-decorator': 'FormItem',
          'x-decorator-props': {},
          'x-component': 'Dict',
          'x-component-props': {
            placeholder: '请选择',
            selectMode: 'modal',
            metaType: 'enum',
            metaValue: 'crm.contract.status',
            selectConfig: {}
          }
        },
        {
          name: '1207000,attachments',
          title: '合同附件',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'attachments',
          'x-component-props': {
            fileTypeKey: 'fileTypeDesc',
            max: 5
          }
        }
      ]
    }
  ];
  useEffect(() => {
    getSchemaConfig();
  }, []);

  useDidShow(() => {
    loadDetail(schema);
  });

  /** 加载详情 */
  const loadDetail = async (schemaConfig: any) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryCustomerContractDetail({ id: contactsId });
      const result: any = res?.data ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1207000': { ...result, ...extJsonToObject(result?.extJson) },
          '1201000': { companyName: result?.companyName }
        },
        fullDict
      );

      setBaseInfo({
        ...newValue,
        '1207000,contracting_party_id': newValue['1207000,contracting_party_id_value']
      });
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode: 1200000, isDetail: 1, blockCode: 1207000 });
      const newSchema: API.Common.SchemaConfig[] = mergeSchema(
        blockToSchema(res.data.records, 'listItem'),
        mergeSchemaConfig
      );

      const schemaConfig: any = [
        {
          name: 1201000,
          title: '基本信息',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: '1201000,company_name',
              title: '客户名称',
              'x-decorator': 'FormItem',
              'x-decorator-props': {
                required: true
              },
              'x-component': 'Input',
              'x-component-props': {
                disabled: true
              }
            }
          ]
        },
        ...newSchema
      ];

      loadDetail(schemaConfig);
      setSchema(schemaConfig);
    } catch (error) {}
  };

  return (
    <View className={`${styles['page']} page-container`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={new Date().getTime()}>
            <View
              style={{
                minHeight: pxTransformNumber(schemaItem?.properties.length * 83.5)
              }}
            >
              <SchemaView schema={schemaItem?.properties} schemaValue={baseInfo} />
            </View>
          </View>
        );
      })}
      {/* 操作栏 */}
      <ActionBar detail={baseInfo} contactsId={contactsId} />
    </View>
  );
};

export default Component;
