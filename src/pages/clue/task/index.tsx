import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';

import { blockToSchema, filterEmptyBlock, flatSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {};

const Page: React.FC = () => {
  const pageRouter = useRouter<PageProps>();
  const {} = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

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
      const newSchema: API.Common.SchemaConfig[] = [
        ...flatSchema(filterEmptyBlock(blockToSchema(res.data.records, 'form'))),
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
          name: 'relevance',
          title: '关联业务',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select.Single',
          'x-component-props': { placeholder: '请选择' },
          'x-validator': [],
          'x-index': 0
        },
        {
          name: 'notifyPersons',
          title: '通知人员',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true, help: '任务创建成功后将以系统消息通知用户' },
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
