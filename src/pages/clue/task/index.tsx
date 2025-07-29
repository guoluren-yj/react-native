import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { getDateTiem } from '@/utils/date-util';
import { blockToSchema, filterEmptyBlock, formatSchemaToValue, mergeSchema } from '@/utils/schema';

import { addTask } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 创建区块 */
const CREATE_BLOCK = '1104000';
/** 固定字段 */
const FIXED_FIELD = ['1104000,notifyPersons', '1104000,followUp', 'bizId'];

type PageRouter = {
  /** 客户id */
  clientId?: string;
};

const Page: React.FC = () => {
  const user = useSelector((state: RootState) => state.user);

  const pageRouter = useRouter<PageRouter>();
  const { clientId } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [defaultValue, setDefaultValue] = useState({});

  const bizIdSchema = {
    name: 'bizId',
    title: '关联业务',
    'x-decorator': 'FormItem',
    'x-decorator-props': { required: true },
    'x-component': 'Select.Single',
    'x-component-props': {
      placeholder: '请选择',
      selectMode: 'jump',
      selectConfig: {
        searchKey: 'companyName',
        hideRole: true,
        hidePhone: true,
        title: '关联业务',
        url: '/tenantLeads/pageList',
        pageUrl: '/pages/common/select-personnel/index',
        name: 'bizId',
        customHost: 'Local',
        customService: 'Crm'
      }
    }
  };

  const notifyPersonsSchema = {
    name: '1104000,notifyPersons',
    title: '通知人员',
    'x-decorator': 'FormItem',
    'x-decorator-props': { help: '任务创建成功后将以系统消息通知用户' },
    'x-component': 'Select.Multi',
    'x-component-props': {
      metaType: 'url',
      metaValue: '/tenant/getTenantEmployee',
      labelKey: 'notifyPersonName',
      valueKey: 'notifyPersonId',
      placeholder: '请选择',
      selectMode: 'jump',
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
    'x-decorator': 'FormItem',
    'x-decorator-props': { required: true },
    'x-component': 'Select.Single',
    'x-component-props': {
      metaType: 'url',
      metaValue: '/tenant/getTenantEmployee',
      placeholder: '请选择',
      selectMode: 'jump',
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
          name: '1104000,task_content',
          title: '',
          'x-component-props': {
            title: '',
            placeholder: '跟进任务内容'
          }
        },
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
    setDefaultValue({
      '1104000,followUp': [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }],
      '1104000,follow_time': getDateTiem()
    });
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
        icon: 'none'
      });
      Taro.navigateBack();
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm hideBlock defaultValue={defaultValue} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
