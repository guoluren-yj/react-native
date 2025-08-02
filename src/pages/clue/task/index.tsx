import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { getDateTiem } from '@/utils/date-util';
import {
  blockToSchema,
  filterEmptyBlock,
  formatSchemaToValue,
  formatValueToSchema,
  getApiFieldByBlockCode,
  mergeSchema
} from '@/utils/schema';

import { addTask } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';
import { editTask, queryTaskDetail } from '@/services/home';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 创建区块 */
const CREATE_BLOCK = '1104000';
/** 固定字段 */
const FIXED_FIELD = ['1104000,notifyPersons', '1104000,followUp', 'bizId'];

type PageRouter = {
  /** 客户id */
  clientId?: string;
  /** 编辑时入参 */
  detailId?: string;
};

const Page: React.FC = () => {
  const user = useSelector((state: RootState) => state.user);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const pageRouter = useRouter<PageRouter>();
  const { clientId, detailId = '' } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [defaultValue, setDefaultValue] = useState<any>({});

  const bizIdSchema = {
    name: 'bizId',
    title: '关联业务',
    'x-validator': [{ required: true, message: '请选择关联业务' }],
    'x-decorator': 'FormItem',
    'x-component': 'Select.Single',
    'x-component-props': {
      placeholder: '请选择',
      selectMode: 'jump',
      disabled: detailId ? true : false,
      selectConfig: {
        searchKey: 'companyName',
        hideRole: true,
        hidePhone: true,
        title: '关联业务',
        url: '/tenantLeads/pageList',
        pageUrl: '/pages/common/select-personnel/index',
        name: 'bizId',
        params: {
          isTransformCustomer: 0
        }
      }
    }
  };

  const notifyPersonsSchema = {
    name: '1104000,notifyPersons',
    title: '通知人员',
    'x-decorator': 'FormItem',
    'x-decorator-props': { help: detailId ? '' : '任务创建成功后将以系统消息通知用户' },
    'x-component': 'Select.Multi',
    'x-component-props': {
      metaType: 'url',
      metaValue: '/tenant/getTenantEmployee',
      labelKey: 'notifyPersonName',
      valueKey: 'notifyPersonId',
      placeholder: '请选择',
      selectMode: 'jump',
      disabled: detailId ? true : false,
      selectConfig: {
        title: '选择通知人员',
        url: '/tenant/getTenantEmployee',
        pageUrl: '/pages/common/select-personnel/index',
        name: '1104000,notifyPersons'
      }
    }
  };

  const followUpSchema = {
    name: '1104000,followUp',
    title: '跟进人员',
    'x-validator': [{ required: true, message: '请选择跟进人员' }],
    'x-decorator': 'FormItem',
    'x-component': 'Select.Single',
    'x-component-props': {
      metaType: 'url',
      metaValue: '/tenant/getTenantEmployee',
      placeholder: '请选择',
      selectMode: 'jump',
      disabled: detailId ? true : false,
      selectConfig: {
        title: '选择跟进人员',
        url: '/tenant/getTenantEmployee',
        pageUrl: '/pages/common/select-personnel/index',
        name: '1104000,followUp'
      }
    }
  };

  const mergeSchemaConfig: any = [
    {
      blockCode: 1104000,
      filterFeild: ['1104000,task_status', '1104000,follow_up'],
      editFeild: [
        {
          name: '1104000,follow_time',
          'x-component-props': {
            minDateQuick: 'Today',
            precision: 'minute'
          }
        }
      ],
      pushFeild: clientId ? [followUpSchema, notifyPersonsSchema] : [followUpSchema, bizIdSchema, notifyPersonsSchema]
    }
  ];

  useLoad(() => {
    if (!detailId) {
      setDefaultValue({
        '1104000,followUp': [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }],
        '1104000,follow_time': getDateTiem()
      });
    }
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: CREATE_BLOCK,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const newSchema: API.Common.SchemaConfig[] =
        mergeSchema(blockToSchema(res.data.records, 'form'), mergeSchemaConfig) ?? [];

      setSchema(newSchema);
    } catch (error) {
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
      const formatValues = formatSchemaToValue(schema, result, FIXED_FIELD);
      const bizId = formatValues.followTaskInfo?.bizId?.[0]?.dataKey ?? clientId;
      const params: any = {
        bizId: bizId,
        followTaskInfo: {
          isCreateLastFollow: 1,
          ...formatValues.followTaskInfo
        }
      };
      delete params.followTaskInfo.bizId;
      await addTask(params);
      Taro.showToast({
        title: '保存成功',
        icon: 'none',
        duration: 1500
      });
      setTimeout(() => {
        Taro.navigateBack();
      }, 1500);
    } catch (error) {
      console.info(error);
    }
  };

  useEffect(() => {
    if (detailId && schema.length > 0) {
      Taro.setNavigationBarTitle({
        title: '编辑线索任务'
      });
      loadDetail(schema);
    }
  }, [schema, detailId]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryTaskDetail(detailId, '1');
      const result: any = res?.data?.extra ?? {};
      const values: any = {};
      values[CREATE_BLOCK] = result ?? {};
      const newValue = formatValueToSchema(schemaConfig, values, fullDict);
      const notifyPersons = result.notifyPersons
        ? result.notifyPersons?.map((item: any) => ({
            dataKey: item.notifyPersonId,
            dataValue: item.notifyPersonName
          }))
        : null;
      setDefaultValue({
        ...newValue,
        '1104000,followUp': newValue['1104000,followUp']
          ? newValue['1104000,followUp']
          : [{ dataKey: result.followUpId, dataValue: result.followUpName }],
        bizId: [{ dataKey: -1, dataValue: result.companyName }],
        '1104000,notifyPersons': newValue['1104000,notifyPersons'] ? newValue['1104000,notifyPersons'] : notifyPersons
      });
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  const handleEditSubmit = async (result: any) => {
    try {
      Taro.showLoading({
        title: '操作中..'
      });
      const res: any = await editTask({
        taskId: defaultValue['1104000,id'],
        taskStatus: defaultValue['1104000,task_status'],
        followContent: result['1104000,task_content'],
        followTime: result['1104000,follow_time']
      });
      if (res.result === 0) {
        setTimeout(() => {
          Taro.showToast({
            title: '修改成功'
          });
        }, 500);
        Taro.navigateBack();
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm hideBlock defaultValue={defaultValue} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
