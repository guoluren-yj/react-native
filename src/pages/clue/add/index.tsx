import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import { options, useLoad, usePullDownRefresh } from '@tarojs/taro';
import React, { useState } from 'react';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<any>({
    belonger: {
      name: 'belonger',
      title: '基本信息',
      type: 'void',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: {
        userName: {
          name: 'userName',
          title: '客户名称',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Input.Duplicate',
          'x-component-props': {
            maxLength: 25,
            placeholder: '输入客户名称',
            payload: {
              reqUrl: '',
              reqParams: {}
            }
          },
          'x-validator': [[{ required: true, message: '请输入客户名称' }]],
          'x-index': 0
        },
        source: {
          name: 'source',
          title: '线索来源',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select',
          'x-component-props': {
            placeholder: '请选择',
            payload: {
              selectMode: 'modal'
            }
          },
          'x-validator': [],
          'x-index': 1,
          enum: [
            {
              dataValue: '选项1',
              dataKey: 1
            },
            {
              dataValue: '选项2',
              dataKey: 2
            },
            {
              dataValue: '选项3',
              dataKey: 3
            },
            {
              dataValue: '选项4',
              dataKey: 4
            }
          ]
        },
        sourceStatus: {
          name: 'sourceStatus',
          title: '线索状态',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select',
          'x-component-props': {
            placeholder: '请选择',
            payload: {
              selectMode: 'modal'
            }
          },
          'x-validator': [],
          'x-index': 2,
          enum: [
            {
              dataValue: '选项1',
              dataKey: 1
            },
            {
              dataValue: '选项2',
              dataKey: 2
            },
            {
              dataValue: '选项3',
              dataKey: 3
            },
            {
              dataValue: '选项4',
              dataKey: 4
            }
          ]
        },
        linkmanName: {
          name: 'linkmanName',
          title: '联系人姓名',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Input',
          'x-component-props': {
            maxLength: 20,
            placeholder: '请输入'
          },
          'x-validator': [[{ required: true, message: '请输入联系人姓名' }]],
          'x-index': 3
        },
        role: {
          name: 'role',
          title: '角色',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select',
          'x-component-props': {
            placeholder: '请选择',
            payload: {
              selectMode: 'modal'
            },
            enum: [
              {
                dataValue: '选项1',
                dataKey: 1
              },
              {
                dataValue: '选项2',
                dataKey: 2
              },
              {
                dataValue: '选项3',
                dataKey: 3
              },
              {
                dataValue: '选项4',
                dataKey: 4
              }
            ]
          },
          'x-validator': [],
          'x-index': 4
        },
        phone: {
          name: 'phone',
          title: '手机号码',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Input',
          'x-component-props': {
            maxLength: 13,
            placeholder: '请输入'
          },
          'x-validator': [[{ required: true, message: '请输入手机号码' }]],
          'x-index': 3
        },
        eMail: {
          name: 'eMail',
          title: '电子邮箱',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Input',
          'x-component-props': {
            placeholder: '请输入'
          },
          'x-validator': [[{ required: true, message: '请输入电子邮箱' }]],
          'x-index': 3
        }
      }
    },
    follow: {
      name: 'follow',
      title: '跟进任务',
      type: 'void',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: {
        enableFollow: {
          name: 'enableFollow',
          title: '创建下次跟进任务',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Switch',
          'x-component-props': {},
          'x-validator': [],
          'x-index': 0
        },
        followContent: {
          name: 'followContent',
          title: '',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Input.TextArea',
          'x-component-props': { placeholder: '跟进任务内容' },
          'x-validator': [],
          'x-index': 0
        },
        followTime: {
          name: 'followTime',
          title: '跟进时间',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'DatePicker',
          'x-component-props': { placeholder: '请选择' },
          'x-validator': [],
          'x-index': 0
        },
        followPerson: {
          name: 'followPerson',
          title: '跟进人员',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select',
          'x-component-props': {
            placeholder: '请选择',
            payload: {
              selectMode: 'jump'
            }
          },
          'x-validator': [],
          'x-index': 2
        },
        notifyPerson: {
          name: 'notifyPerson',
          title: '通知人员',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select',
          'x-component-props': {
            placeholder: '请选择',
            payload: {
              selectMode: 'jump'
            }
          },
          'x-validator': [],
          'x-index': 2
        }
      }
    }
  });

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm schema={schema}></SchemaForm>
    </View>
  );
};

export default Page;
