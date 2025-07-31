import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useRef, useState } from 'react';

import { blockToSchema, flatSchema, getFieldSchemaMap } from '@/utils/schema';
import { getData, resetData, setData } from '@/utils/transform';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaFilter from '@/components/schema-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const formRef = useRef<any>(null);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        isSearch: 1,
        isEnableBlock: 1,
        isEnable: 1,
        blockCode: '1101000'
      });
      const newSchema: API.Common.SchemaConfig[] = [
        {
          name: 'classify',
          title: '线索分类',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Single',
          'x-component-props': {
            metaType: 'enum',
            metaValue: 'crm.leads.classify'
          }
        },
        ...flatSchema(blockToSchema(res.data.records, 'filter')),
        {
          name: 'belonger',
          title: '归属人员',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'searchUserIds',
              title: '指定人员',
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                metaType: 'url',
                metaValue: '/tenant/getTenantEmployee',
                title: '指定人员',
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '指定人员',
                  pageUrl: '/pages/common/select-personnel/index',
                  url: '/tenant/getTenantEmployee',
                  name: 'searchUserIds'
                }
              }
            },
            {
              name: 'groupCodes',
              title: '指定部门',
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                title: '指定部门',
                placeholder: '请选择',
                selectMode: 'treeModal',
                selectConfig: {
                  title: '选择指定部门',
                  name: 'groupCodes'
                }
              }
            }
          ]
        },
        {
          name: 'lastFollow',
          title: '最后跟进时间',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.RangePicker'
        }
      ];
      setSchema(newSchema);
      setTimeout(() => {
        getDetail();
      }, 500);
    } catch (error) {
      console.info(error);
    }
  };

  const getDetail = () => {
    const newValue: any = getData('clueFilter');
    if (newValue) {
      const copy = JSON.parse(JSON.stringify(newValue));
      resetData('clueFilter');
      formRef.current.setFieldsValue(copy.values);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      setData('clueFilter', {
        values: result,
        schema: schema
      });
      Taro.navigateBack();
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaFilter schema={schema} onChange={handleSubmit} getRef={(ref) => (formRef.current = ref)}></SchemaFilter>
    </View>
  );
};

export default Page;
