import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, getFieldSchemaMap } from '@/utils/schema';

import { queryTenantCustomerDetail, saveOrUpdate } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  id: string;
};

const Page: React.FC<PageProps> = (props) => {
  const pageRouter = useRouter<PageProps>();
  const { id } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [defaultValue, setDefaultValue] = useState<any>(null);

  useLoad(() => {
    getSchemaConfig();
    getDetail();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1,
        invertBlockCode: '1208000,1207000,1206000,1205000,1204000'
      });
      const customSchemaFeild: any[] = [
        {
          // 对应区块的name
          blockCode: 1201000,
          // 需要新增的字段
          feild: [
            {
              name: 'sysIdentityConfigIds',
              title: '客户身份',
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Select.Single',
              'x-component-props': {
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '选择人员',
                  url: '/employee/pages',
                  pageUrl: '/pages/common/client-identity/index',
                  name: 'sysIdentityConfigIds'
                }
              },
              'x-validator': [],
              'x-index': 2
            },
            {
              name: 'principalUserId',
              title: '归属人员',
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Select.Single',
              'x-component-props': {
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '选择人员',
                  url: '/employee/pages',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'principalUserId'
                }
              },
              'x-validator': [],
              'x-index': 2
            }
          ]
        }
      ];
      const filterEmptyBlockSchema = [
        ...filterEmptyBlock(blockToSchema(res.data.records, 'form', true)).map((schemaItem) => {
          const obj = customSchemaFeild.find((feild: any) => feild.blockCode === schemaItem.name);
          return {
            ...schemaItem,
            properties: [...(schemaItem?.properties || []), ...(obj?.feild || [])]
          };
        })
      ];
      const newSchema: API.Common.SchemaConfig[] = filterEmptyBlockSchema.filter(
        (item) => item.name !== 1209000 && item.name !== 1202000
      );
      const taskSchema2 =
        filterEmptyBlockSchema
          .find((item: any) => item.name === 1202000)
          ?.properties?.filter((item) => item.blockCode === 1202000)
          ?.map((item) => {
            if (item.name === '1202000,related_customer_id') {
              item['x-component-props'] = {
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '选择客户',
                  url: '/tenantCustomer/queryTenantCustomerPage',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: '1202000,related_customer_id',
                  customHost: 'Local',
                  customService: 'Crm'
                }
              };
            }
            return item;
          }) ?? [];

      newSchema.push({
        name: 'follow',
        title: '附加信息',
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: [
          {
            name: 'region',
            title: '所在地区',
            type: 'Array<string | number>',
            'x-decorator': 'FormItem',
            'x-decorator-props': { required: true },
            'x-component': 'Select.Single',
            'x-component-props': {
              placeholder: '请选择',
              selectMode: 'areaPicker',
              name: 'region',
              fieldName: {
                keyName: 'label',
                valueName: 'value'
              }
            },
            'x-validator': [],
            'x-index': 2
          },
          ...taskSchema2
        ]
      });
      console.log('newSchema', newSchema[0]);
      setSchema([...newSchema]);
    } catch (error) {
      console.info(error);
    }
  };

  /** 加载页面配置 */
  const getDetail = async () => {
    const res = await queryTenantCustomerDetail({ tenantCustomerId: id });
    const val = {
      company_name: res.data.companyName,
      mnemonic_name: res.data.mnemonicName,
      company_type: [
        {
          dataKey: res.data.companyType,
          dataValue: '123456'
        }
      ]
    };
    setDefaultValue(val);
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const FIELD_TO_SCHEMA = getFieldSchemaMap(schema);
      const addCustomerCustomerJson: any = {};
      const contactsInfoExtJson: any = {};
      const followTaskInfoExtJson: any = {};
      const fixedField = ['isCreateLastFollow', 'taskContent', 'followTime', 'taskFollowUserId', 'notifyUserList'];
      schema.forEach((item) => {
        if (item.blockCode === 1201000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          addCustomerCustomerJson[item.name] = result[item.name] ?? null;
        }
        if (item.blockCode === 1203000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          contactsInfoExtJson[item.name] = result[item.name] ?? null;
        }
        if (item.blockCode === 1203000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          followTaskInfoExtJson[item.name] = result[item.name] ?? null;
        }
      });
      console.log('result===>', result);

      const params = {
        addCustomerCustomerVo: {
          companyName: result['1201000,company_name'],
          mnemonicName: result['1201000,mnemonic_name'],
          companyType: result['1201000,company_type'][0]?.dataKey,
          source: result['1201000,source'][0]?.dataKey,
          stage: result['1201000,stage'][0]?.dataKey,
          starRating: result['1201000,star_rating'],
          principalUserId: result['principalUserId'][0]?.dataKey,
          principalUserName: result['principalUserId'][0]?.dataValue,
          sysIdentityConfigIds: result['sysIdentityConfigIds']?.map((item: any) => {
            return item.dataKey || '';
          }),
          sysIdentityConfigNames: result['sysIdentityConfigIds']?.map((item: any) => {
            return item.dataValue || '';
          }),
          extJson: JSON.stringify(addCustomerCustomerJson)
        },
        addCustomerAdditionalVo: {
          detailedAddress: result['1202000,detailed_address'],
          remark: result['1202000,remark'],
          relatedCustomerId: result['1202000,related_customer_id'][0]?.dataKey,
          provinceId: result['region'] && result['region'][0]?.value,
          provinceName: result['region'] && result['region'][0]?.label,
          cityId: result['region'] && result['region'][0]?.children[0]?.value,
          cityName: result['region'] && result['region'][0]?.children[0]?.label,
          areaId: result['region'] && result['region'][0]?.children[0]?.children[0]?.value,
          areaName: result['region'] && result['region'][0]?.children[0]?.children[0]?.label,
          extJson: '{}'
        },
        addCustomerContactVo: {
          name: result['1203000,name'],
          phone: result['1203000,phone'],
          email: result['1203000,email'],
          roleType: result['1203000,role_type'][0]?.dataKey,
          extJson: JSON.stringify(contactsInfoExtJson)
        }
      };

      const req = saveOrUpdate;
      const res = await req(params);

      if (res.data?.createCustomer && !res?.data?.shareLeads) {
        Taro.showToast({
          title: '客户添加成功',
          icon: 'none',
          duration: 2000
        });
      }
      if (!res.data?.createCustomer && res?.data?.shareLeads) {
        Taro.showToast({
          title: '客户不在本公司服务范围内，已分享给指定公司服务',
          icon: 'none',
          duration: 2000
        });
      }
      if (res.data?.createCustomer && res?.data?.shareLeads) {
        Taro.showToast({
          title: '客户添加成功，已同步分享给指定公司服务',
          icon: 'none',
          duration: 2000
        });
      }

      Taro.navigateBack({
        delta: 1
      });
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      {defaultValue && <SchemaForm defaultValue={defaultValue} schema={schema} onChange={handleSubmit} />}
    </View>
  );
};

export default Page;
