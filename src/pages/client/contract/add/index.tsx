import { View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { formatToDate, isStartTimeLimitEndTime } from '@/utils/date-util';
import { blockToSchema, extJsonToObject, formatSchemaToValue, formatValueToSchema, mergeSchema } from '@/utils/schema';

import { addCustomerContract, editCustomerContract, queryCustomerContractDetail } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 合同区块 */
const CREATE_BLOCK = '1207000';
/** 固定字段 */
const FIXED_FIELD: string[] = ['1207000,attachments'];

type PageProps = {
  /** 合同id */
  contactsId?: string;
  /** 客户id */
  tenantCustomerId: string;
  /** 客户名称 */
  tenantCustomerName: string;
};

const Page: React.FC = () => {
  const { t } = useTranslation(['client', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { tenantCustomerId = '', tenantCustomerName = '', contactsId = '' } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<any>({});

  const mergeSchemaConfig: any = [
    {
      name: '1207000',
      blockCode: 1207000,
      editFeild: [
        {
          name: '1207000,contracting_party_id',
          isSystem: 1,
          'x-component-props': {
            metaType: 'url',
            metaValue: '/companyOrg/queryPage/relevanceCompany',
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            selectConfig: {
              title: t('client.contractAdd.selectSigning'),
              url: '/companyOrg/queryPage/relevanceCompany',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1207000,contracting_party_id',
              customHost: 'MossGroup',
              customService: 'MossUserCenter',
              searchKey: 'companyName',
              dataKey: 'memberCid',
              dataValue: 'name',
              hideRole: true,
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
          name: '1207000,attachments',
          isSystem: 1,
          title: t('client.contractAdd.attachments'),
          'x-decorator': 'FormItem',
          'x-component': 'Upload',
          'x-component-props': {
            max: 5,
            fileTypeKey: 'fileTypeDesc',
            isFile: true
          },
          'x-validator': [
            {
              required: true,
              message: t('client.contractAdd.attachmentsPlaceholder')
            }
          ]
        }
      ]
    }
  ];

  useLoad(() => {
    setFormValue({
      '1201000,company_name': tenantCustomerName
    });
    getSchemaConfig();
  });

  useEffect(() => {
    if (contactsId && schema && fullDict) {
      Taro.setNavigationBarTitle({
        title: t('client.contractAdd.editContract')
      });
      loadDetail(schema);
    }
  }, [schema, contactsId, fullDict]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryCustomerContractDetail({ id: contactsId });
      const result: any = res?.data ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1207000': { ...result, ...extJsonToObject(result?.extJson) }
        },
        fullDict
      );

      setFormValue({
        '1201000,company_name': result?.companyName,
        ...newValue,
        '1207000,contracting_party_id': [
          { dataKey: result?.contractingPartyId, dataValue: result?.contractingPartyIdValue }
        ]
      });
    } catch (error) {
      console.info(error);
    } finally {
      setTimeout(() => {
        Taro.hideLoading();
      }, 1000);
    }
  };

  /** 加载配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: CREATE_BLOCK,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const newSchema: API.Common.SchemaConfig[] = mergeSchema(
        blockToSchema(res.data.records, 'form'),
        mergeSchemaConfig
      );

      setSchema([
        // {
        //   name: 1201000,
        //   title: '基本信息',
        //   'x-decorator': 'FormItem',
        //   'x-component': 'FormGrid',
        //   properties: [
        //     {
        //       name: '1201000,company_name',
        //       title: '客户名称',
        //       'x-validator': [
        //         {
        //           required: true,
        //           message: `请输入客户名称`
        //         }
        //       ],
        //       'x-decorator': 'FormItem',
        //       'x-component': 'Input',
        //       'x-component-props': {
        //         disabled: true
        //       }
        //     }
        //   ]
        // },
        ...newSchema
      ]);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const { contract } = formatSchemaToValue(schema, result, FIXED_FIELD);

      const isValidContractTime = isStartTimeLimitEndTime(contract.startDate, contract.endDate);
      if (isValidContractTime === 'invalid' || isValidContractTime) {
        Taro.showToast({
          title: t('common:message.startDateCannotExceedEndDate'),
          icon: 'none',
          mask: true
        });
        return;
      }

      const params: any = {
        id: contactsId || tenantCustomerId,
        ...contract,
        extJson: contract?.extJson,
        contractingPartyId: contract?.contractingPartyId?.personId,
        contractingPartyIdValue: contract?.contractingPartyId?.personName,
        productIds: (contract?.productIds && contract?.productIds?.split(',')) || null,
        startDate: formatToDate(contract?.startDate, 'YYYY-MM-DD'),
        endDate: formatToDate(contract?.endDate, 'YYYY-MM-DD')
      };
      if (contactsId) {
        await editCustomerContract(params);
      } else {
        await addCustomerContract(params);
      }
      Taro.showToast({
        title: t('common:message.saveSuccess'),
        icon: 'none',
        duration: 1500,
        mask: true
      });
      setTimeout(() => {
        Taro.navigateBack();
      }, 1500);
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm hideBlock defaultValue={formValue} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
