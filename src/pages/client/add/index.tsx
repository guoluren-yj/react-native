import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, getFieldSchemaMap } from '@/utils/schema';

import { saveOrUpdate } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        // blockCode: 1201000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1,
        invertBlockCode: '1209000,1208000,1207000,1206000,1205000,1204000'
      });
      const filterEmptyBlockSchema = filterEmptyBlock(blockToSchema(res.data.records, 'form'));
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
                  title: '选择',
                  url: '/employee/pages',
                  pageUrl: '/pages/common/client-identity/index',
                  name: 'sysIdentityConfigIds'
                }
              },
              'x-validator': [],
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
                  title: '选择',
                  url: '/employee/pages',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'principalUserId'
                }
              },
              'x-validator': [],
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
        }
      ];
      const newSchema: API.Common.SchemaConfig[] = [
        ...filterEmptyBlockSchema.map((schemaItem) => {
          const obj = customSchemaFeild.find((feild: any) => feild.blockCode === schemaItem.name);
          return {
            ...schemaItem,
            properties: [...(schemaItem?.properties || []), ...(obj?.feild || [])]
          };
        }),
        {
          name: 'follow',
          title: '跟进任务',
          type: 'void',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'isCreateLastFollow',
              title: '创建下次跟进任务',
              type: 'string',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Switch',
              'x-component-props': {},
              'x-validator': [],
              'x-index': 0
            },
            {
              name: 'taskContent',
              title: '',
              type: 'string',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Input.TextArea',
              'x-component-props': { placeholder: '跟进任务内容' },
              'x-validator': [],
              'x-index': 0,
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
              name: 'followTime',
              title: '跟进时间',
              type: 'string',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'DatePicker',
              'x-component-props': { placeholder: '请选择' },
              'x-validator': [],
              'x-index': 0,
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
              name: 'taskFollowUserId',
              title: '跟进人员',
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Select.Single',
              'x-component-props': {
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '选择',
                  url: '/employee/pages',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'taskFollowUserId'
                }
              },
              'x-validator': [],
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
              title: '通知人员',
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Select.Multi',
              'x-component-props': {
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '选择',
                  url: '/employee/pages',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'notifyUserList'
                }
              },
              'x-validator': [],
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
        }
      ];
      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      console.log('result===>', result);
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
        addCustomerAdditionalVo: {},
        addCustomerTaskVo: {
          taskContent: result['taskContent'],
          followTime: result['followTime'],
          taskFollowUserId: result['taskFollowUserId'][0].dataKey,
          taskFollowUserName: result['taskFollowUserId'][0].dataValue,
          followUpName: result['followUpName'],
          isCreateLastFollow: result['isCreateLastFollow'],
          notifyUserList: result['notifyUserList']?.map((item: any) => {
            return {
              userId: item.dataKey || '',
              userName: item.dataValue || ''
            };
          }),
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
      const res = await saveOrUpdate(params);
      console.log('res', res);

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
      <SchemaForm defaultValue={{ taskContent: false }} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
