import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, flatSchema } from '@/utils/schema';

import { addTask } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  clientId?: string;
};

const Page: React.FC = () => {
  const pageRouter = useRouter<PageProps>();
  const { clientId } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

  const fixedSchema: API.Common.SchemaConfig[] = [
    {
      name: 'notifyPersons',
      title: '通知人员',
      'x-decorator': 'FormItem',
      'x-decorator-props': { required: true, help: '任务创建成功后将以系统消息通知用户' },
      'x-component': 'Select.Multi',
      'x-component-props': {
        placeholder: '请选择',
        selectMode: 'jump',
        selectConfig: {
          title: '选择',
          url: '/tenant/getTenantEmployee',
          pageUrl: '/pages/common/select-personnel/index',
          name: 'notifyPersons'
        }
      },
      'x-validator': [],
      'x-index': 2
    }
  ];

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: 1104000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const taskSchema =
        flatSchema(filterEmptyBlock(blockToSchema(res.data.records, 'form')))?.map((item) => {
          const schemaItem = { ...item };
          if (item.name === '1104000,follow_content') {
            schemaItem.title = '';
            schemaItem['x-component-props']!.placeholder = '跟进任务内容';
          }
          if (item.name === '1104000,follow_up') {
            schemaItem['x-component-props']!.selectMode = 'jump';
            schemaItem['x-component-props']!.selectConfig = {
              title: '选择跟进人员',
              url: '/tenant/getTenantEmployee',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1104000,follow_up'
            };
          }
          return schemaItem;
        }) ?? [];

      const newSchema: API.Common.SchemaConfig[] = [...taskSchema];
      if (!clientId) {
        newSchema.push({
          name: 'bizId',
          title: '关联业务',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select.Single',
          'x-component-props': {
            placeholder: '请选择',
            selectMode: 'jump',
            selectConfig: {
              hideRole: true,
              hidePhone: true,
              title: '关联业务',
              url: '/tenantLeads/pageList',
              pageUrl: '/pages/common/select-personnel/index',
              name: 'bizId',
              customHost: 'Local',
              customService: 'Crm'
            }
          },
          'x-validator': [],
          'x-index': 2
        });
      }
      newSchema.push(...fixedSchema);

      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const fixedField = ['bizId', 'notifyPersons'];
      const followTaskInfoExtJson: any = [];

      schema.forEach((item) => {
        if (item.blockCode === 1104000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          followTaskInfoExtJson.push({
            fieldCode: item.name,
            fieldValue: result[item.name] ?? null
          });
        }
      });

      const params: any = {
        bizId: clientId,
        followTaskInfo: {
          followContent: result['1104000,task_content'] || '',
          followTime: result['1104000,follow_time'] || '',
          isCreateLastFollow: 1,
          followUp: {
            personId: result['1104000,follow_up']?.[0]?.dataKey,
            personName: result['1104000,follow_up']?.[0]?.dataValue
          },
          notifyPersons: result['notifyPersons']?.map((item: any) => {
            return {
              notifyPersonId: item.dataKey || '',
              notifyPersonName: item.dataValue || ''
            };
          }),
          extJson: JSON.stringify(followTaskInfoExtJson)
        }
      };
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
      <SchemaForm schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
