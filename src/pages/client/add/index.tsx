import { Modal } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { PKS_CLUE_CLIENT } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import {
  blockToSchema,
  extJsonToObject,
  filterEmptyBlock,
  formatSchemaToValue,
  formatValueToSchema,
  getApiFieldByBlockCode
} from '@/utils/schema';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import { checkDuplicate, editTenantCustomer, queryTenantCustomerDetail, saveOrUpdate } from '@/services/client';
import { convertCustomer, queryDetail } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 编辑区块 */
const CLUE_EDIT_BLOCK = '1101000,1102000';

type PageProps = {
  /** 线索id 转客户时 回显部分表单值 */
  leadsId?: string;
  /** 客户id 客户编辑回显 */
  clientId: string;
  // 编辑客户时不能改客户名称
  enableUpdateName: string;
};

const Page: React.FC = () => {
  const { t } = useTranslation(['client', 'common']);
  const { fullDict, user } = useSelector((state: RootState) => {
    return {
      fullDict: state.dict.fullDict,
      user: state.user
    };
  });
  const [formValue, setFormValue] = useState<any>({
    isCreateLastFollow: false,
    taskFollowUserId: [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }],
    principalUserId: [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }]
  });
  const pageRouter = useRouter<PageProps>();
  const { leadsId, clientId, enableUpdateName } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const detailRef = useRef<any>(null);
  const [duplicateVisible, setDuplicateVisible] = useState<any>(null);
  // 联系人Id
  const primaryContactsRespRef = useRef<any>(null);

  useLoad(() => {
    getSchemaConfig();
    if (leadsId) {
      Taro.setNavigationBarTitle({
        title: t('client.clientDetail.convertCustomer')
      });
      return;
    }
    if (clientId) {
      Taro.setNavigationBarTitle({
        title: t('client.clientDetail.editCustomer')
      });
      return;
    }

    Taro.setNavigationBarTitle({
      title: t('client.clientDetail.title')
    });
  });

  useEffect(() => {
    if (clientId && schema?.length && fullDict) {
      loadDetail(schema);
    }
  }, [schema, clientId, fullDict]);

  useEffect(() => {
    if (leadsId && schema?.length && fullDict) {
      loadClueDetail(schema);
    }
  }, [schema, leadsId, fullDict]);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      Taro.showLoading({
        title: t('common:message.loading'),
        mask: true
      });
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1,
        invertBlockCode: leadsId
          ? '1209000,1208000,1207000,1206000,1205000,1204000'
          : '1208000,1207000,1206000,1205000,1204000'
      });
      Taro.hideLoading();
      const customSchemaFeild: any[] = [
        {
          // 对应区块的name
          blockCode: 1201000,
          // 需要新增的字段
          feild: [
            {
              name: 'sysIdentityConfigIds',
              title: t('client.clientDetail.customerIdentity'),
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-component': 'Select.Single',
              isSystem: 1,
              'x-component-props': {
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                selectConfig: {
                  title: t('common:navigatorTopText.seletePerson'),
                  pageUrl: '/pages/common/client-identity/index',
                  name: 'sysIdentityConfigIds'
                }
              },
              'x-validator': [
                {
                  required: true,
                  message: t('client.clientDetail.selectCustomerIdentity')
                }
              ],
              'x-index': 2
            },
            !clientId && {
              name: 'principalUserId',
              title: t('client.clientDetail.porincipalUserId'),
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              isSystem: 1,
              'x-component': 'Select.Single',
              'x-component-props': {
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                selectConfig: {
                  title: t('common:navigatorTopText.seletePerson'),
                  url: '/tenant/getTenantEmployee',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'principalUserId'
                }
              },
              'x-validator': [
                {
                  required: true,
                  message: t('client.clientDetail.porincipalUserIdPlaceholder')
                }
              ],
              'x-index': 3
            }
          ]?.filter((item) => item)
        }
      ];
      const filterEmptyBlockSchema = [
        ...filterEmptyBlock(blockToSchema(res.data.records, 'form'))?.map((schemaItem) => {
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

      newSchema?.forEach((item) => {
        if (item.name == 1201000) {
          item?.properties?.forEach((sub) => {
            if (sub.name == '1201000,company_name') {
              sub['x-component-props'] = {
                ...(sub['x-component-props'] || {}),
                disabled: enableUpdateName == '0',
                reqParams: {
                  customerId: clientId,
                  leadsId: leadsId
                }
              };
            }
          });
        }
      });

      const taskSchema =
        filterEmptyBlockSchema
          .find((item: any) => item.name === 1209000)
          ?.properties?.filter((item) => item.blockCode === 1209000 && item.name !== '1209000,task_status')
          ?.map((item) => {
            const schemaItem = { ...item };
            if (item.name === '1209000,task_content') {
              schemaItem['x-component-props']!.placeholder = t('client.clientDetail.followTaskContent');
            }
            if (item.name === '1209000,follow_time') {
              schemaItem['x-component-props'] = {
                ...schemaItem['x-component-props'],
                minDateQuick: 'Today',
                precision: 'minute'
              };
            }
            schemaItem['x-reactions'] = {
              dependencies: {
                property: 'value',
                source: 'isCreateLastFollow',
                name: 'value'
              },
              fulfill: {
                state: {
                  visible: (depValue: any) => {
                    return depValue === true;
                  }
                }
              }
            };
            return schemaItem;
          }) ?? [];

      const taskSchema2 =
        filterEmptyBlockSchema
          .find((item: any) => item.name === 1202000)
          ?.properties?.filter((item) => item.blockCode === 1202000)
          ?.map((item) => {
            if (item.name === '1202000,related_customer_id') {
              item['x-component-props'] = {
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                selectConfig: {
                  title: t('client.clientDetail.selectCustomer'),
                  url: '/tenantCustomer/queryTenantCustomerPage',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: '1202000,related_customer_id',
                  searchKey: 'searchKey',
                  hidePhone: true,
                  hideRole: true,
                  params: {
                    permissionLimitFlag: 0
                  }
                }
              };
            }
            return item;
          }) ?? [];

      newSchema.push({
        name: '1202000',
        title: t('client.clientDetail.additionalInformation'),
        blockCode: 1202000,
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: [
          {
            name: 'region',
            title: t('client.clientDetail.location'),
            type: 'Array<string | number>',
            isSystem: 1,
            'x-decorator': 'FormItem',
            'x-component': 'Select.Single',
            'x-component-props': {
              placeholder: t('common:schema.select.placeholder'),
              selectMode: 'areaPicker',
              name: 'region',
              fieldName: {
                keyName: 'label',
                valueName: 'value'
              }
            },
            'x-validator': [
              {
                required: true,
                message: t('client.clientDetail.locationPlaceholder')
              }
            ],
            'x-index': 2
          },
          ...taskSchema2
        ]
      });

      if (!leadsId && !clientId) {
        newSchema.push({
          name: '1209000',
          title: t('client.clientDetail.followTask'),
          blockCode: 1209000,
          isSystem: 1,
          type: 'void',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'isCreateLastFollow',
              title: t('client.clientDetail.createNextFollowTask'),
              type: 'string',
              'x-decorator': 'FormItem',
              'x-component': 'Switch',
              'x-component-props': {},
              'x-validator': [],
              'x-index': 0
            },
            ...taskSchema,
            {
              name: 'taskFollowUserId',
              title: t('client.clientDetail.followTaskPerson'),
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              isSystem: 1,
              'x-component': 'Select.Single',
              'x-component-props': {
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                selectConfig: {
                  title: t('common:schema.select.placeholder'),
                  url: '/tenant/getTenantEmployee',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'taskFollowUserId'
                }
              },
              'x-validator': [
                {
                  required: true,
                  message: t('client.clientDetail.followTaskPersonPlaceholder')
                }
              ],
              'x-index': 2,
              'x-reactions': {
                dependencies: {
                  property: 'value',
                  source: 'isCreateLastFollow',
                  name: 'value'
                },
                fulfill: {
                  state: {
                    visible: (depValue: any) => {
                      return depValue === true;
                    }
                  }
                }
              }
            },
            {
              name: 'notifyUserList',
              title: t('client.clientDetail.notifyPerson'),
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: false, help: t('client.clientDetail.notifyPersonDetail') },
              'x-component': 'Select.Multi',
              isSystem: 1,
              'x-component-props': {
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                selectConfig: {
                  title: t('common:schema.select.placeholder'),
                  url: '/tenant/getTenantEmployee',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'notifyUserList'
                }
              },
              'x-validator': [
                {
                  required: false,
                  message: t('client.clientDetail.notifyPersonPlaceholder')
                }
              ],
              'x-index': 2,
              'x-reactions': {
                dependencies: {
                  property: 'value',
                  source: 'isCreateLastFollow',
                  name: 'value'
                },
                fulfill: {
                  state: {
                    visible: (depValue: any) => {
                      return depValue === true;
                    }
                  }
                }
              }
            }
          ]
        });
      }

      setSchema([...newSchema]);
    } catch (error) {
      Taro.hideLoading();
      console.info(error);
    }
  };

  /** 查重 */
  const handleCheckDuplicate = async (companyName: string) => {
    try {
      Taro.showLoading({
        title: t('common:message.checkDuplicate'),
        mask: true
      });
      const res: any = await checkDuplicate({
        companyName: companyName,
        customerId: clientId,
        leadsId: leadsId,
        isFuzzy: false
      });
      Taro.hideLoading();
      if (res?.data?.records?.length) {
        setDuplicateVisible(res?.data?.records);
        return true;
      }
    } catch (error) {
      Taro.hideLoading();
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const FIXED_FIELD: any[] = [
        'isCreateLastFollow',
        'taskContent',
        'followTime',
        'taskFollowUserId',
        'notifyUserList',
        'sysIdentityConfigIds',
        'principalUserId'
      ];
      const extJson = formatSchemaToValue(schema, result, FIXED_FIELD);

      // 添加和转移客户的客户名称不能重复
      const flag = await handleCheckDuplicate(result['1201000,company_name']);
      if (flag) {
        return;
      }

      const params = {
        tenantCustomerId: clientId,
        addCustomerCustomerVo: {
          leadsId: leadsId,
          companyName: result['1201000,company_name'],
          mnemonicName: result['1201000,mnemonic_name'],
          companyType: result['1201000,company_type'] && result['1201000,company_type'][0]?.dataKey,
          source: result['1201000,source'] && result['1201000,source'][0]?.dataKey,
          stage: result['1201000,stage'] && result['1201000,stage'][0]?.dataKey,
          starRating: Array.isArray(result['1201000,star_rating'])
            ? result['1201000,star_rating'][0]
            : result['1201000,star_rating'],
          principalUserId:
            (result['principalUserId'] && result['principalUserId'][0]?.dataKey) ||
            (detailRef?.current && detailRef?.current['1201000,principal_resp']?.principalId),
          principalUserName:
            (result['principalUserId'] && result['principalUserId'][0]?.dataValue) ||
            (detailRef?.current && detailRef?.current['1201000,principal_resp']?.principalIdValue),
          sysIdentityConfigIds:
            result['sysIdentityConfigIds'] &&
            result['sysIdentityConfigIds']?.map((item: any) => {
              return item.dataKey || '';
            }),
          sysIdentityConfigNames:
            result['sysIdentityConfigIds'] &&
            result['sysIdentityConfigIds']?.map((item: any) => {
              return item.dataValue || '';
            }),
          extJson: extJson.addCustomerCustomerVo?.extJson
        },
        addCustomerAdditionalVo: {
          detailedAddress: result['1202000,detailed_address'],
          remark: result['1202000,remark'],
          relatedCustomerId: result['1202000,related_customer_id']?.[0]?.dataKey,
          relatedCustomerName: result['1202000,related_customer_id']?.[0]?.dataValue,
          provinceId: result['region'] && result['region'][0]?.value,
          provinceName: result['region'] && result['region'][0]?.label,
          cityId: result['region'] && result['region'][0]?.children[0]?.value,
          cityName: result['region'] && result['region'][0]?.children[0]?.label,
          districtId: result['region'] && result['region'][0]?.children[0]?.children[0]?.value,
          districtName: result['region'] && result['region'][0]?.children[0]?.children[0]?.label,
          extJson: extJson.addCustomerAdditionalVo?.extJson
        },
        addCustomerTaskVo:
          result['isCreateLastFollow'] && !leadsId && !clientId
            ? {
                taskContent: result['1209000,task_content'],
                followTime: result['1209000,follow_time'],
                taskFollowUserId: result['taskFollowUserId'][0].dataKey,
                taskFollowUserName: result['taskFollowUserId'][0].dataValue,
                isCreateLastFollow: result['isCreateLastFollow'],
                notifyUserList: result['notifyUserList']?.map((item: any) => {
                  return {
                    userId: item.dataKey || '',
                    userName: item.dataValue || ''
                  };
                }),
                extJson: extJson.addCustomerTaskVo?.extJson
              }
            : null,
        addCustomerContactVo: {
          name: result['1203000,name'],
          phone: result['1203000,phone'],
          email: result['1203000,email'],
          roleType:
            (result['1203000,role_type'] &&
              result['1203000,role_type'][0] &&
              result['1203000,role_type'][0]?.dataKey) ||
            '',
          id: primaryContactsRespRef.current || null,
          extJson: extJson.addCustomerContactVo?.extJson
        }
      };

      const req = leadsId != null ? convertCustomer : clientId != null ? editTenantCustomer : saveOrUpdate;
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await req(params);
      if (clientId) {
        Taro.showToast({
          title: t('common:message.actionSuccess'),
          icon: 'none',
          duration: 2000,
          mask: true
        });
      }
      if (res.data?.createCustomer && !res?.data?.shareLeads) {
        Taro.hideToast();
        Taro.showToast({
          title:
            leadsId != null
              ? t('client.clientDetail.convertCustomerSuccess')
              : t('client.clientDetail.customerAddSuccess'),
          icon: 'none',
          duration: 2000,
          mask: true
        });
      }
      if (!res.data?.createCustomer && res?.data?.shareLeads) {
        Taro.hideToast();
        Taro.showToast({
          title: t('client.clientDetail.customerNotInServiceRange'),
          icon: 'none',
          duration: 2000,
          mask: true
        });
      }
      if (res.data?.createCustomer && res?.data?.shareLeads) {
        Taro.hideToast();
        Taro.showToast({
          title:
            leadsId != null
              ? t('client.clientDetail.convertCustomerSuccessAndShare')
              : t('client.clientDetail.customerAddSuccessAndShare'),
          icon: 'none',
          duration: 2000,
          mask: true
        });
      }
      setTimeout(() => {
        Taro.hideLoading();
        Taro.navigateBack({
          delta: 1
        });
      }, 2000);
    } catch (error) {
      console.info(error);
    }
  };

  /** 加载客户详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryTenantCustomerDetail({ tenantCustomerId: clientId });
      const result = res?.data ?? {};
      primaryContactsRespRef.current = result?.primaryContactsResp?.id;
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1201000': { ...(result || {}), ...extJsonToObject(result?.extJson) },
          '1202000': {
            ...(result?.customerAdditionalResp || {}),
            ...extJsonToObject(result?.customerAdditionalResp?.extJson)
          },
          '1203000': {
            ...(result?.primaryContactsResp || {}),
            ...extJsonToObject(result?.primaryContactsResp?.extJson)
          }
        },
        fullDict
      );
      const values = {
        ...newValue,
        isCreateLastFollow: false,
        sysIdentityConfigIds: result?.identityResps?.map((item: any) => {
          return {
            dataKey: Number(item?.identityId),
            dataValue: item?.name
          };
        }),
        principalUserId: [
          {
            dataKey: `${result?.principalResp?.principalId}`,
            dataValue: result?.principalResp?.principalIdValue
          }
        ],
        '1202000,related_customer_id': result?.customerAdditionalResp?.relatedCustomerId
          ? [
              {
                dataKey: `${result?.customerAdditionalResp?.relatedCustomerId || ''}`,
                dataValue: result?.customerAdditionalResp?.relatedCustomerName
              }
            ]
          : [],
        region: [
          {
            children: [
              {
                children: [
                  {
                    label: result?.customerAdditionalResp?.districtName,
                    value: result?.customerAdditionalResp?.districtId
                  }
                ],
                label: result?.customerAdditionalResp?.cityName,
                value: result?.customerAdditionalResp?.cityId
              }
            ],
            label: result?.customerAdditionalResp?.provinceName,
            value: result?.customerAdditionalResp?.provinceId
          }
        ],
        taskFollowUserId: [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }]
      };
      detailRef.current = values;
      setFormValue(values);
    } catch (error) {
      console.info(error);
    } finally {
      setTimeout(() => {
        Taro.hideLoading();
      }, 1000);
    }
  };

  /** 加载线索详情 */
  const loadClueDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryDetail({ id: leadsId });
      const result: any = res?.data?.extra ?? {};
      const values: any = {};
      CLUE_EDIT_BLOCK.split(',').forEach((item) => {
        values[item] = result[getApiFieldByBlockCode(item)] ?? {};
      });
      const newValue = formatValueToSchema(schemaConfig, values, fullDict);

      setFormValue({
        isCreateLastFollow: false,
        '1201000,company_name': newValue['1101000,company_name'],
        principalUserId: newValue['1101000,follow_up_id']
          ? [
              {
                dataKey: newValue['1101000,follow_up_id'],
                dataValue: newValue['1101000,follow_up_name']
              }
            ]
          : [],
        '1203000,email': newValue['1102000,email'],
        '1203000,phone': newValue['1102000,phone'],
        '1203000,role_type': newValue['1102000,role_type']
          ? [
              {
                dataKey: newValue['1102000,role_type'],
                dataValue: getTextByDict(fullDict['crm.roleType'], `${newValue['1102000,role_type']}`)
              }
            ]
          : [],
        '1203000,name': newValue['1102000,name'],
        taskFollowUserId: [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }]
      });
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm defaultValue={formValue} schema={schema} onChange={handleSubmit}></SchemaForm>

      {!!duplicateVisible && (
        <Modal
          title={t('client.clientDetail.duplicateResult')}
          transparent
          maskClosable
          visible={duplicateVisible}
          footer={[
            {
              text: t('common:button.iSee'),
              onPress: () => {
                setDuplicateVisible(false);
              }
            }
          ]}
        >
          <ScrollView style={{ maxHeight: pxTransformNumber(600) }}>
            {[...duplicateVisible]?.map((item: any) => {
              return (
                <View className='mt-10 line-bottom ps-16' key={item.companyName}>
                  <Text className='text-hint mb-10'>
                    {t('client.clientDetail.duplicateType')}: {getTextByDict(PKS_CLUE_CLIENT, `${item.type}`)}
                  </Text>
                  <View className='flex flex-row justify-between items-center mb-10'>
                    <Text className='text-btn'>{item.companyName || ''}</Text>
                    <Text className='text-hint'>{getTextByDict(fullDict['crm.leads.status'], `${item.status}`)}</Text>
                  </View>
                  <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                    <Text className='text-hint'>
                      {t('client.clientDetail.lastFollow')}: {formatToMinute(item.lastFollowTime)}
                    </Text>
                  </View>
                  <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                    <Text className='text-hint mt-10'>
                      {t('client.clientDetail.followUp')}: {item.followUpName || ''}
                    </Text>
                  </View>
                  <View style={{ width: pxTransformNumber(430) }}>
                    <Text>
                      {t('client.clientDetail.lastFollowContent')}: {item.lastFollowContent || ''}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </Modal>
      )}
    </View>
  );
};

export default Page;
