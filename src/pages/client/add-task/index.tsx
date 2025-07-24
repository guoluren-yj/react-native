import type { RootState } from '@/store';
import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { blockToSchema, filterEmptyBlock, getFieldSchemaMap } from '@/utils/schema';

import { addTenantCustomerTask } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  id: string;
};
const Page: React.FC<PageProps> = () => {
  const user = useSelector((state: RootState) => state.user.user);
  const pageRouter = useRouter<PageProps>();
  const { id } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useLoad(() => {
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res2 = await queryTenantFieldsByBlock({
        moduleCode: 1200000,
        blockCode: 1209000,
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const filterEmptyBlockSchema = [...filterEmptyBlock(blockToSchema(res2.data.records, 'form'))];
      const newSchema: API.Common.SchemaConfig[] = filterEmptyBlockSchema.filter((item) => item.name !== 1209000);

      const taskSchema =
        filterEmptyBlockSchema
          .find((item: any) => item.name === 1209000)
          ?.properties?.filter((item) => item.blockCode === 1209000 && item.name !== '1209000,task_status')
          ?.map((item) => {
            const schemaItem = { ...item };
            if (item.name === '1209000,task_content') {
              schemaItem.title = '';
              schemaItem['x-component-props']!.placeholder = '跟进任务内容';
            }
            return schemaItem;
          }) ?? [];

      const feildArr: any = [
        {
          name: 'taskFollowUserId',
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
              name: 'taskFollowUserId'
            }
          },
          'x-validator': [
            {
              required: true,
              message: `请选择跟进人员`
            }
          ],
          'x-index': 2
        },
        {
          name: 'notifyUserList',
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
              name: 'notifyUserList'
            }
          },
          'x-validator': [
            {
              required: true,
              message: `请选择通知人员`
            }
          ],
          'x-index': 2
        }
      ];

      if (!id) {
        feildArr.push({
          name: 'sysIdentityConfigIds',
          title: '关联业务',
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-decorator-props': { required: true },
          'x-component': 'Select.Single',
          'x-component-props': {
            placeholder: '请选择',
            selectMode: 'jump',
            selectConfig: {
              title: '选择客户',
              url: '/tenantCustomer/queryTenantCustomerPage',
              pageUrl: '/pages/common/select-personnel/index',
              name: 'sysIdentityConfigIds',
              customHost: 'Local',
              customService: 'Crm'
            }
          },
          'x-validator': [],
          'x-index': 2
        });
      }

      newSchema.push({
        name: 'follow',
        title: '跟进任务',
        type: 'void',
        'x-decorator': 'FormItem',
        'x-component': 'FormGrid',
        properties: [...taskSchema, ...feildArr]
      });
      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const FIELD_TO_SCHEMA = getFieldSchemaMap(schema);
      const addCustomerCustomerJson: any = {};
      const fixedField = ['isCreateLastFollow', 'taskContent', 'followTime', 'taskFollowUserId', 'notifyUserList'];
      schema.forEach((item) => {
        if (item.blockCode === 1209000 && !item.isSystem && !fixedField.includes(item.name as string)) {
          addCustomerCustomerJson[item.name] = result[item.name] ?? null;
        }
      });
      console.log('result===>', result);

      const params = {
        tenantCustomerId: (result['sysIdentityConfigIds'] && result['sysIdentityConfigIds'][0]?.dataKey) || id,
        taskContent: result['1209000,task_content'] || '',
        followTime: result['1209000,follow_time'] || '',
        taskFollowUserId: result['taskFollowUserId'] && result['taskFollowUserId'][0]?.dataKey,
        taskFollowUserName: result['taskFollowUserId'] && result['taskFollowUserId'][0]?.dataValue,
        notifyUserList: result['notifyUserList']?.map((item: any) => {
          return {
            userId: item.dataKey || '',
            userName: item.dataValue || ''
          };
        }),
        extJson: '{}'
      };
      console.log('params===>', params);
      await addTenantCustomerTask(params);
      Taro.showToast({
        title: '新建任务成功',
        icon: 'none',
        mask: true,
        duration: 1500
      });

      setTimeout(() => {
        Taro.navigateBack({
          delta: 1
        });
      }, 1500);
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm
        defaultValue={{
          isCreateLastFollow: false,
          taskFollowUserId: [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.realName }]
        }}
        schema={schema}
        onChange={handleSubmit}
      ></SchemaForm>
    </View>
  );
};

export default Page;
