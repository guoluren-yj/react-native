import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, getFieldSchemaMap } from '@/utils/schema';

import { saveOrUpdate } from '@/services/clue';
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
      const newSchema: API.Common.SchemaConfig[] = [
        ...filterEmptyBlock(blockToSchema(res.data.records, 'form')),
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
              name: 'followContent',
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
              name: 'followUpId',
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
                  name: 'followUpId'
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
              name: 'notifyPersons',
              title: '通知人员',
              type: 'Array<string | number>',
              'x-decorator': 'FormItem',
              'x-decorator-props': { required: true },
              'x-component': 'Select.Multi',
              'x-component-props': {
                placeholder: '请选择',
                payload: {
                  selectMode: 'jump'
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
      const FIELD_TO_SCHEMA = getFieldSchemaMap(schema);
      const leadsInfoExtJson: any = [];
      const contactsInfoExtJson: any = [];
      const followTaskInfoExtJson: any = [];
      const fixedField = ['isCreateLastFollow', 'followContent', 'followTime', 'followUpId', 'notifyPersons'];
      schema.forEach((item) => {
        if (item.blockCode === 1101000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          leadsInfoExtJson.push({
            fieldCode: item.name,
            fieldValue: result[item.name] ?? null
          });
        }
        if (item.blockCode === 1102000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          contactsInfoExtJson.push({
            fieldCode: item.name,
            fieldValue: result[item.name] ?? null
          });
        }
        if (item.blockCode === 1103000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          followTaskInfoExtJson.push({
            fieldCode: item.name,
            fieldValue: result[item.name] ?? null
          });
        }
      });
      const res = await saveOrUpdate({
        leadsInfo: {
          companyName: result['1101000,company_name'],
          source: result['1101000,source'],
          status: result['1101000,status'],
          extJson: JSON.stringify(leadsInfoExtJson)
        },
        contactsInfo: {
          name: result['1102000,name'],
          roleType: result['1102000,roleType'],
          phone: result['1102000,phone'],
          email: result['1102000,email'],
          extJson: JSON.stringify(contactsInfoExtJson)
        },
        followTaskInfo: {
          followContent: result['followContent'],
          followTime: result['followTime'],
          followUpId: result['followUpId'],
          followUpName: result['followUpName'],
          isCreateLastFollow: result['isCreateLastFollow'],
          notifyPersons: result['notifyPersons']?.map((item: any) => {
            return {
              notifyPersonId: item.dataKey || '',
              notifyPersonName: item.dataValue || ''
            };
          }),

          extJson: JSON.stringify(followTaskInfoExtJson)
        }
      });
      console.log(FIELD_TO_SCHEMA, 11111111);
      console.log(result, 222222222);
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm defaultValue={{ followContent: false }} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
