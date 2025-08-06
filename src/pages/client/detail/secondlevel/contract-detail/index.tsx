import { View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, extJsonToObject, formatValueToSchema, mergeSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryCustomerContractDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaView from '@/components/schema-view';

import ActionBar from './actionBar';

import styles from './index.module.scss';

type PageProps = {
  id: any; // 客户Id
  contactsId: string; // 联系人Id
};
const Component = () => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageProps>();
  const { contactsId } = pageRouter.params;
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
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            selectConfig: {
              title: t('client.clientDetail.contract.selectSigning'),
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
          title: t('client.clientDetail.contract.contractStatus'),
          'x-decorator': 'FormItem',
          'x-decorator-props': {},
          'x-component': 'Dict',
          'x-component-props': {
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'modal',
            metaType: 'enum',
            metaValue: 'crm.contract.status',
            selectConfig: {}
          }
        },
        {
          name: '1207000,attachments',
          title: t('client.clientDetail.contract.contractAttachment'),
          'x-decorator': 'FormItem',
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
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.contractDetail')
    });
  }, []);

  useEffect(() => {
    loadDetail(schema);
  }, [schema]);

  useDidShow(() => {
    loadDetail(schema);
  });

  /** 加载详情 */
  const loadDetail = async (schemaConfig: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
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

      console.log(
        'newValue',
        {
          ...newValue,
          '1207000,contracting_party_id': newValue['1207000,contracting_party_id_value']
        }['1207000,attachments'].length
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
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        isDetail: 1,
        blockCode: 1207000,
        isEnableBlock: 1,
        isEnable: 1
      });
      const newSchema: API.Common.SchemaConfig[] = mergeSchema(
        blockToSchema(res.data.records, 'listItem'),
        mergeSchemaConfig
      );

      const schemaConfig: any = [
        // {
        //   name: 1201000,
        //   title: '基本信息',
        //   'x-decorator': 'FormItem',
        //   'x-component': 'FormGrid',
        //   properties: [
        //     {
        //       name: '1201000,company_name',
        //       title: '客户名称',
        //       'x-decorator': 'FormItem',
        //       'x-component': 'Input',
        //       'x-component-props': {
        //         disabled: true
        //       },
        //       'x-validator': [{ required: true, message: '请选择客户' }]
        //     }
        //   ]
        // },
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
          <View key={idx}>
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
