import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock } from '@/utils/schema';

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
        moduleCode: 1100000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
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
  const handleSubmit = (res: any) => {
    console.log(res, 222222222);
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
