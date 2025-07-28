import { View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from '@/store';
import { setHomeFilter } from '@/store/reducer/home';

import SchemaFilter from '@/components/schema-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const dispatch = useDispatch();
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const homeFilter = useSelector((state: RootState) => state.home.homeFilter);
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const formRef = useRef<any>(null);

  useLoad(() => {
    getSchemaConfig();
  });

  useEffect(() => {
    const {
      groupCodes: filGroupCodes,
      searchUserIds: filSearchUserIds,
      taskStatus: filTaskStatus,
      userType: filUserType
    } = homeFilter;

    formRef.current.setFieldsValue({
      groupCodes: filGroupCodes,
      searchUserIds: filSearchUserIds,
      taskStatus: filTaskStatus,
      userType: filUserType
    });
  }, []);

  const handleSubmit = (result: any) => {
    try {
      dispatch(
        setHomeFilter({
          userType: result.userType || [],
          taskStatus: result.taskStatus || [],
          searchUserIds: result.searchUserIds || [],
          groupCodes: result.groupCodes || []
        })
      );
      Taro.navigateBack();
    } catch (error) {}
  };

  const onFieldsChange = (changedFields: any) => {
    const { name, value } = changedFields[0];
    switch (name[0]) {
      case 'taskStatus': // 日历状态筛选
        {
          if (value.length > 1 && value[value.length - 1] === '') {
            formRef.current.setFieldsValue({
              taskStatus: ['']
            });
            return;
          }
          if (value.includes('') && value.length > 1) {
            const newVal = value.filter((item: string) => item !== '');
            formRef.current.setFieldsValue({
              taskStatus: newVal
            });
          }
        }
        break;
      case 'userType': // 负责人
        {
          formRef.current.setFieldsValue({
            searchUserIds: [],
            groupCodes: []
          });
        }
        break;
      case 'searchUserIds': // 选择了指定人员
        {
          formRef.current.setFieldsValue({
            userType: [],
            groupCodes: []
          });
        }
        break;
      case 'groupCodes': // 选择了指定部门
        {
          formRef.current.setFieldsValue({
            userType: [],
            searchUserIds: []
          });
        }
        break;
    }
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const newSchema: API.Common.SchemaConfig[] = [
        {
          name: 'taskStatus',
          title: '日程状态筛选',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Multi',
          'x-component-props': {
            allKey: null
          },
          enum: [
            {
              dataValue: '全部',
              dataKey: ''
            },
            ...fullDict['crm.taskStatus']
          ]
        },
        {
          name: 'userType',
          title: '日程负责人筛选',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Single',
          'x-component-props': {
            allKey: null
          },
          enum: [
            {
              dataValue: '全部',
              dataKey: ''
            },
            {
              dataValue: '本人的',
              dataKey: '1'
            },
            {
              dataValue: '下属的',
              dataKey: '2'
            }
          ]
        },
        {
          name: 'ids',
          title: '',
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
                  url: ''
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

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaFilter
        schema={schema}
        onChange={handleSubmit}
        getRef={(ref) => (formRef.current = ref)}
        onFieldsChange={onFieldsChange}
      />
    </View>
  );
};

export default Page;
