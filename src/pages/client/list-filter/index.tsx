import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useRef, useState } from 'react';

import { formatToDate, isStartTimeLimitEndTime } from '@/utils/date-util';
import { blockToSchema, flatSchema } from '@/utils/schema';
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
        moduleCode: 1200000,
        isSearch: 1,
        isEnableBlock: 1,
        isEnable: 1,
        blockCode: '1201000'
      });
      const newSchema: API.Common.SchemaConfig[] = [
        {
          name: 'customerClass',
          title: '客户分类',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Multi',
          'x-component-props': {
            metaType: 'enum',
            metaValue: 'crm.custoner.classify'
          }
        },
        ...flatSchema(blockToSchema(res.data.records, 'filter')),
        {
          name: 'status',
          title: '客户状态',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Single',
          'x-component-props': {
            allKey: null
          },
          enum: [
            {
              dataValue: '全部',
              dataKey: '-1'
            },
            {
              dataValue: '未启动',
              dataKey: '0'
            },
            {
              dataValue: '已启动',
              dataKey: '1'
            }
          ]
        },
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
                title: '指定人员',
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '选择指定人员',
                  url: '/tenant/getTenantEmployee',
                  pageUrl: '/pages/common/select-personnel/index',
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
                  url: ''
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
      setSchema(
        newSchema.map((item) => {
          if (item.name === '1201000,star_rating') {
            return {
              ...item,
              'x-component': 'Checkbox.Tag.Multi'
            };
          }
          return item;
        })
      );
      setTimeout(() => {
        getDetail();
      }, 500);
    } catch (error) {
      console.info(error);
    }
  };

  const getDetail = () => {
    const newValue: any = getData('clientFilter');
    if (newValue) {
      const copy = JSON.parse(JSON.stringify(newValue));
      resetData('clientFilter');
      formRef.current.setFieldsValue(copy.values);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      if (!validateCallback?.()) {
        return;
      }
      setData('clientFilter', {
        values: result,
        schema: schema
      });
      Taro.navigateBack();
    } catch (error) {
      console.info(error);
    }
  };

  const validateCallback = () => {
    const values = formRef.current.getFieldsValue();
    const { lastFollow } = values;
    if (lastFollow) {
      if (formatToDate(lastFollow[0]) === formatToDate(lastFollow[1])) {
        return true;
      }
      if (isStartTimeLimitEndTime(lastFollow[0], lastFollow[1])) {
        Taro.showToast({
          title: '开始时间不能大于结束时间',
          icon: 'none',
          mask: true
        });
        return false;
      }
    }
    return true;
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaFilter schema={schema} onChange={handleSubmit} getRef={(ref) => (formRef.current = ref)} />
    </View>
  );
};

export default Page;
