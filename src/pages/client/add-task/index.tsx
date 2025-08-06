import { View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import {
  blockToSchema,
  extJsonToObject,
  filterEmptyBlock,
  formatSchemaToValue,
  formatValueToSchema
} from '@/utils/schema';

import { addTenantCustomerTask } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';
import { editTask, queryTaskDetail } from '@/services/home';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  id: string;
  /** 编辑时入参 */
  detailId?: string;
};
const Page: React.FC<PageProps> = () => {
  const { t } = useTranslation(['client', 'common']);
  const { fullDict, user } = useSelector((state: RootState) => {
    return {
      fullDict: state.dict.fullDict,
      user: state.user
    };
  });
  const pageRouter = useRouter<PageProps>();
  const { id, detailId = '' } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [defaultValue, setDefaultValue] = useState<any>({});

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.addTask')
    });
  }, []);

  useLoad(() => {
    if (!detailId) {
      setDefaultValue({
        isCreateLastFollow: false,
        taskFollowUserId: [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }]
      });
    }
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      Taro.showLoading({
        title: t('common:message.loading'),
        mask: true
      });
      const res2 = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: 1209000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      Taro.hideLoading();
      const filterEmptyBlockSchema = [...filterEmptyBlock(blockToSchema(res2.data.records, 'form'))];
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
            if (item.name === '1209000,follow_time') {
              schemaItem['x-component-props'] = {
                ...schemaItem['x-component-props'],
                minDateQuick: 'Today',
                precision: 'minute'
              };
            }
            return schemaItem;
          }) ?? [];

      const feildArr: any = [
        {
          name: 'taskFollowUserId',
          title: t('client.clientDetail.followTaskPerson'),
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-component': 'Select.Single',
          isSystem: 1,
          'x-component-props': {
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            disabled: detailId ? true : false,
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
          'x-index': 2
        },
        {
          name: 'notifyUserList',
          title: t('client.clientDetail.notifyPerson'),
          'x-decorator': 'FormItem',
          isSystem: 1,
          'x-decorator-props': { required: false, help: t('client.clientDetail.notifyPersonDetail') },
          'x-component': 'Select.Multi',
          'x-component-props': {
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            disabled: detailId ? true : false,
            selectConfig: {
              title: t('common:schema.select.placeholder'),
              url: '/tenant/getTenantEmployee',
              pageUrl: '/pages/common/select-personnel/index',
              name: 'notifyUserList'
            }
          }
        }
      ];

      if (!id) {
        feildArr.push({
          name: 'sysIdentityConfigIds',
          title: t('client.addTask.relatedBusiness'),
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          isSystem: 1,
          'x-component': 'Select.Single',
          'x-component-props': {
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            disabled: detailId ? true : false,
            hidePhone: true,
            hideRole: true,
            selectConfig: {
              title: t('client.clientDetail.selectCustomer'),
              searchKey: 'searchKey',
              url: '/tenantCustomer/queryTenantCustomerPage',
              pageUrl: '/pages/common/select-personnel/index',
              name: 'sysIdentityConfigIds',
              params: {
                permissionLimitFlag: 1
              }
            }
          },
          'x-validator': [
            {
              required: true,
              message: t('client.addTask.relatedBusinessPlaceholder')
            }
          ]
        });
      }

      newSchema.push({
        name: '1209000',
        title: '',
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: [...taskSchema, ...feildArr]
      });
      setSchema(newSchema);
    } catch (error) {
      Taro.hideLoading();
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    if (detailId) {
      handleEditSubmit(result);
      return;
    }
    try {
      Taro.showLoading({
        title: t('common:message.saveLoading'),
        mask: true
      });
      const FIXED_FIELD: any = ['taskFollowUserId', 'notifyUserList'];

      const extJson = formatSchemaToValue(schema, result, FIXED_FIELD);

      const params = {
        tenantCustomerId: (result['sysIdentityConfigIds'] && result['sysIdentityConfigIds'][0]?.dataKey) || id,
        taskContent: result['1209000,task_content'] || '',
        followTime: result['1209000,follow_time'] || '',
        taskFollowUserId: result['taskFollowUserId'] && result['taskFollowUserId'][0]?.dataKey,
        taskFollowUserName: result['taskFollowUserId'] && result['taskFollowUserId'][0]?.dataValue,
        notifyUserList: result['notifyUserList']?.map((item: any) => {
          return {
            userId: item.dataKey || '',
            userName: item.dataValue || ''
          };
        }),
        extJson: extJson?.addCustomerTaskVo?.extJson || '[]'
      };
      await addTenantCustomerTask(params);
      Taro.showToast({
        title: t('client.addTask.addTaskSuccess'),
        icon: 'none',
        mask: true
      });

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

  useEffect(() => {
    if (detailId && schema.length > 0) {
      Taro.setNavigationBarTitle({
        title: t('client.addTask.editTask')
      });
      loadDetail(schema);
    }
  }, [schema, detailId]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryTaskDetail(detailId, '2');
      const result: any = res?.data?.extra ?? {};
      const values: any = {};
      values['1209000'] = result ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1209000': { ...result, ...extJsonToObject(result?.extJson) }
        },
        fullDict
      );

      const notifyPersons = result.notifyPersons
        ? result.notifyPersons?.map((item: any) => ({
            dataKey: item.notifyPersonId,
            dataValue: item.notifyPersonName
          }))
        : null;

      setDefaultValue({
        ...newValue,
        taskFollowUserId: [{ dataKey: result.followUpId, dataValue: result.followUpName }],
        sysIdentityConfigIds: [{ dataKey: -1, dataValue: result.companyName }],
        notifyUserList: notifyPersons
      });
    } catch (error) {
      console.info(error);
    } finally {
      setTimeout(() => {
        Taro.hideLoading();
      }, 500);
    }
  };

  const handleEditSubmit = async (result: any) => {
    try {
      Taro.showLoading({
        title: t('common:message.saveLoading'),
        mask: true
      });

      const FIXED_FIELD: any[] = [];
      const extJson = formatSchemaToValue(schema, result, FIXED_FIELD);

      await editTask({
        taskId: defaultValue['1209000,id'],
        taskStatus: defaultValue['1209000,task_status'],
        followContent: result['1209000,task_content'],
        followTime: result['1209000,follow_time'],
        extJson: extJson?.addCustomerTaskVo?.extJson || '[]'
      });
      Taro.showToast({
        title: t('common:message.editSuccess'),
        mask: true
      });
      setTimeout(() => {
        Taro.navigateBack({
          delta: 1
        });
      }, 1500);
    } catch (error) {
      Taro.hideLoading();
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm defaultValue={defaultValue} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
