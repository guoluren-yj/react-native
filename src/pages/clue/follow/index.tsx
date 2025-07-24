import type { RootState } from '@/store';
import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { blockToSchema, filterEmptyBlock, flatSchema } from '@/utils/schema';
import { getTextByDict } from '@/utils/tools';

import { addFollowUpRecord } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  clientId?: string;
  clientName?: string;
  clientStatus?: string;
};

const Page: React.FC = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { clientId = '', clientName = '', clientStatus = '' } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [defaultValue, setDefaultValue] = useState({});

  useLoad(() => {
    setDefaultValue({
      '1101000,company_name': clientId ? [{ dataKey: clientId, dataValue: clientName }] : [],
      '1101000,status': clientStatus
        ? [{ dataKey: clientStatus, dataValue: getTextByDict(fullDict['crm.leads.status'], `${clientStatus}`) }]
        : []
    });
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const followRes = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: 1103000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const taskRes = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: 1104000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const followSchema =
        flatSchema(blockToSchema(followRes.data.records, 'form'))?.filter((item) => {
          return !['1103000,contacts_id', '1103000,follow_up'].includes(item.name as string);
        }) ?? [];

      const taskSchema =
        flatSchema(blockToSchema(taskRes.data.records, 'form'))
          ?.filter((item) => !['1104000,task_status'].includes(item.name as string))
          ?.map((item) => {
            const schemaItem = { ...item };
            if (item.name === '1104000,follow_content') {
              schemaItem.title = '';
              schemaItem['x-component-props']!.placeholder = '跟进任务内容';
            }
            if (item.name === '1104000,follow_up') {
              schemaItem['x-component-props']!.selectMode = 'jump';
              schemaItem['x-component-props']!.selectConfig = {
                title: '选择跟进人员',
                url: '/employee/pages',
                pageUrl: '/pages/common/select-personnel/index',
                name: '1104000,follow_up'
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

      const fixedSchema: API.Common.SchemaConfig[] = [
        {
          name: '1101000,company_name',
          title: '客户名称',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select.Single',
          'x-component-props': {
            placeholder: '请选择',
            selectMode: 'jump',
            selectConfig: {
              title: '选择客户',
              url: '/tenantLeads/pageList',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1101000,company_name',
              customHost: 'Local',
              customService: 'Crm'
            }
          },
          'x-validator': []
        },
        {
          name: '1101000,status',
          title: '线索状态',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select.Single',
          'x-component-props': {
            placeholder: '请选择',
            selectMode: 'modal',
            metaType: 'enum',
            metaValue: 'crm.customer.stage'
          },
          'x-validator': [],
          'x-index': 2
        }
      ];

      const newSchema: API.Common.SchemaConfig[] = [
        ...followSchema,
        ...fixedSchema,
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
              'x-decorator-props': {},
              'x-component': 'Switch',
              'x-component-props': {},
              'x-validator': [],
              'x-index': 0
            },
            ...taskSchema,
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
                  url: '/employee/pages',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'notifyPersons'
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
      const fixedField = ['isCreateLastFollow', 'notifyPersons'];
      const followRecordExtJson: any = [];
      const followTaskInfoExtJson: any = [];

      schema.forEach((item) => {
        if (item.blockCode === 1103000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          followRecordExtJson.push({
            fieldCode: item.name,
            fieldValue: result[item.name] ?? null
          });
        }
        if (item.blockCode === 1104000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          followTaskInfoExtJson.push({
            fieldCode: item.name,
            fieldValue: result[item.name] ?? null
          });
        }
      });

      const params: any = {
        leadsInfo: {
          id: result['1101000,company_name']?.[0]?.dataKey,
          companyName: result['1101000,company_name']?.[0]?.dataValue,
          status: result['1101000,status']?.[0]?.dataKey
        },
        followRecord: {
          followType: result['1103000,follow_type']?.[0]?.dataKey,
          followTime: result['1103000,follow_time'] || '',
          followContent: result['1103000,follow_content'] || '',
          extJson: JSON.stringify(followRecordExtJson)
        }
      };
      if (result['isCreateLastFollow']) {
        params.followTaskInfo = {
          followContent: result['1104000,task_content'] || '',
          followTime: result['1104000,follow_time'] || '',
          followUp: {
            personId: result['1104000,follow_up']?.[0]?.dataKey,
            personName: result['1104000,follow_up']?.[0]?.dataValue
          },
          isCreateLastFollow: result['isCreateLastFollow'] ? 1 : 0,
          notifyPersons: result['notifyPersons']?.map((item: any) => {
            return {
              notifyPersonId: item.dataKey || '',
              notifyPersonName: item.dataValue || ''
            };
          }),
          extJson: JSON.stringify(followTaskInfoExtJson)
        };
      }
      await addFollowUpRecord(params);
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
      <SchemaForm defaultValue={defaultValue} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
