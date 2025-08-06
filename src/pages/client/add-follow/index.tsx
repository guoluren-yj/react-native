import { View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { getDateTiem } from '@/utils/date-util';
import { blockToSchema, filterEmptyBlock, formatSchemaToValue } from '@/utils/schema';
import { setData } from '@/utils/transform';

import { addTenantCustomerFollow, queryCustomerContacts } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  defaultValue: any;
  id?: string;
  from?: 'changeTaskStatus';
};

const Page: React.FC<PageProps> = () => {
  const { t } = useTranslation(['client', 'common']);
  const user = useSelector((state: RootState) => state.user);
  const pageRouter = useRouter<PageProps>();
  const { defaultValue, id, from } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [values, setValues] = useState<any>(defaultValue ? JSON.parse(defaultValue) : {});

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.addFollow')
    });
  }, []);

  useLoad(() => {
    getSchemaConfig();
    // 跟进的时候查询查询联系人
    if (id) {
      getContactList();
    } else {
      setValues({
        ...values,
        '1208000,follow_time': getDateTiem()
      });
    }
  });

  const getContactList = async () => {
    try {
      const res = await queryCustomerContacts({
        id
      });
      const person = res.data?.records?.find((item: any) => {
        return item.isPrimary == 1;
      });
      if (person) {
        setValues({
          ...values,
          isCreateLastFollow: false,
          '1208000,contacts_id': [
            {
              dataKey: person.id,
              dataValue: person.name
            }
          ],
          '1208000,follow_time': getDateTiem()
        });
      }
    } catch (error) {}
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      Taro.showLoading({
        title: t('common:message.loading'),
        mask: true
      });
      const res1 = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: '1208000',
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const res2 = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: '1209000',
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      Taro.hideLoading();
      const customSchemaFeild: any[] = [
        {
          // 对应区块的name
          blockCode: 1208000,
          name: '1208000',
          // 需要新增的字段
          feild: [
            {
              name: 'sysIdentityConfigIds',
              title: t('client.addFollow.customerName'),
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-component': 'Select.Single',
              isSystem: 1,
              'x-component-props': {
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                disabled: !!id || from,
                selectConfig: {
                  searchKey: 'searchKey',
                  hideRole: true,
                  hidePhone: true,
                  title: t('common:navigatorTopText.selectCustomer'),
                  url: '/tenantCustomer/queryTenantCustomerPage',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'sysIdentityConfigIds',
                  neededFeildName: 'sysIdentityConfigIds',
                  resetFeildName: '1208000,contacts_id'
                }
              },
              'x-validator': [
                {
                  required: true,
                  message: t('client.addFollow.customerNameSelete')
                }
              ],
              'x-index': 2
            },
            {
              name: 'stage',
              title: t('client.addFollow.stage'),
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              isSystem: 1,
              'x-component': 'Select.Single',
              'x-component-props': {
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'modal',
                metaType: 'enum',
                metaValue: 'crm.customer.stage',
                selectConfig: {}
              },
              'x-validator': [
                {
                  required: true,
                  message: t('client.addFollow.stageSelect')
                }
              ],
              'x-index': 2
            },
            {
              name: 'star_rating',
              title: t('client.addFollow.starRating'),
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              isSystem: 1,
              'x-component': 'Select.Star',
              'x-component-props': {},
              'x-validator': [
                {
                  required: true,
                  message: t('client.addFollow.starRatingSelect')
                }
              ],
              'x-index': 2
            }
          ],
          pushFeild: [
            {
              name: '1208000,attachments',
              isSystem: 1,
              title: t('client.addFollow.visitPhoto'),
              'x-decorator': 'FormItem',
              'x-component': 'Upload',
              'x-component-props': {
                max: 5,
                fileTypeKey: 'fileTypeDesc'
              }
            }
          ]
        }
      ];
      const filterEmptyBlockSchema = [
        ...filterEmptyBlock(blockToSchema(res1.data.records, 'form')).map((schemaItem) => {
          const obj = customSchemaFeild.find((feild: any) => feild.blockCode === schemaItem.name);
          return {
            ...schemaItem,
            title: '',
            properties: [...(obj?.feild || []), ...(schemaItem?.properties || []), ...(obj?.pushFeild || [])]?.map(
              (item) => {
                if (item.name === '1208000,follow_time') {
                  item['x-component-props'] = {
                    ...item['x-component-props'],
                    maxDateQuick: 'Today',
                    precision: 'minute'
                  };
                }
                if (item.blockCode == 1208000) {
                }
                return item;
              }
            )
          };
        }),

        ...filterEmptyBlock(blockToSchema(res2.data.records, 'form')).map((schemaItem) => {
          const obj = customSchemaFeild.find((feild: any) => feild.blockCode === schemaItem.name);
          return {
            ...schemaItem,
            properties: [...(schemaItem?.properties || []), ...(obj?.feild || [])]?.map((item) => {
              if (item.name === '1209000,follow_time') {
                item['x-component-props'] = {
                  ...item['x-component-props'],
                  minDateQuick: 'Today',
                  precision: 'minute'
                };
              }
              return item;
            })
          };
        })
      ];
      const newSchema: API.Common.SchemaConfig[] = filterEmptyBlockSchema.filter((item) => item.name !== 1209000);

      const taskSchema =
        filterEmptyBlockSchema
          .find((item: any) => item.name === 1209000)
          ?.properties?.filter((item) => item.blockCode === 1209000 && item.name !== '1209000,task_status')
          ?.map((item) => {
            const schemaItem = { ...item };
            if (item.name === '1209000,task_content') {
              schemaItem['x-component-props']!.placeholder = t('client.clientDetail.followTaskContent');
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

      newSchema.push({
        name: '1209000',
        title: t('client.clientDetail.followTask'),
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: [
          {
            name: 'isCreateLastFollow',
            title: t('client.clientDetail.createNextFollowTask'),
            type: 'string',
            'x-decorator': 'FormItem',
            isSystem: 1,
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
            isSystem: 1,
            'x-component': 'Select.Multi',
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

      setSchema(newSchema);
    } catch (error) {
      Taro.hideLoading();
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      Taro.showLoading({
        title: t('common:message.saveLoading'),
        mask: true
      });
      const FIXED_FIELD: any[] = [];

      const extJson = formatSchemaToValue(schema, result, FIXED_FIELD);

      const params = {
        tenantCustomerId: result['sysIdentityConfigIds'] && result['sysIdentityConfigIds'][0]?.dataKey,
        followTime: result['1208000,follow_time'],
        followContent: result['1208000,follow_content'],
        followType: result['1208000,follow_type'] && result['1208000,follow_type'][0]?.dataKey,
        contactsId: result['1208000,contacts_id'] && result['1208000,contacts_id'][0]?.dataKey,
        contactsName: result['1208000,contacts_id'] && result['1208000,contacts_id'][0]?.dataKey,
        customerStarRating: result['star_rating'],
        customerStage: result['stage'] && result['stage'][0]?.dataKey,
        attachmentVOList: extJson?.follow?.attachments,
        extJson: extJson.follow?.extJson,
        addTenantCustomerTaskVO: result['isCreateLastFollow']
          ? {
              tenantCustomerId: result['sysIdentityConfigIds'] && result['sysIdentityConfigIds'][0]?.dataKey,
              taskContent: result['1209000,task_content'],
              followTime: result['1209000,follow_time'],
              taskFollowUserId: result['taskFollowUserId'] && result['taskFollowUserId'][0]?.dataKey,
              taskFollowUserName: result['taskFollowUserId'] && result['taskFollowUserId'][0]?.dataValue,
              isCreateLastFollow: result['isCreateLastFollow'],
              notifyUserList: result['notifyUserList']?.map((item: any) => {
                return {
                  userId: item.dataKey || '',
                  userName: item.dataValue || ''
                };
              }),
              extJson: extJson.addCustomerTaskVo?.extJson
            }
          : null
      };

      await addTenantCustomerFollow(params);

      Taro.showToast({
        title: t('client.addFollow.addFollowSuccess'),
        icon: 'none',
        mask: true
      });

      if (from === 'changeTaskStatus') {
        setData('taskDetailStatusToComplete', true);
      }
      setTimeout(() => {
        Taro.navigateBack({
          delta: 1
        });
      }, 1500);
    } catch (error) {
      Taro.hideLoading();
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm
        defaultValue={{
          isCreateLastFollow: false,
          ...values,
          taskFollowUserId: [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }]
        }}
        schema={schema}
        onChange={handleSubmit}
      ></SchemaForm>
    </View>
  );
};

export default Page;
