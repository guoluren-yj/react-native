import type { RootState } from '@/store';
import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { blockToSchema, filterEmptyBlock, formatValueToSchema } from '@/utils/schema';
import { getData, resetData, setData } from '@/utils/transform';

import { queryDetail, saveOrUpdate } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  /** 编辑时入参 */
  detailId?: string;
};

const Page: React.FC = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { detailId = '' } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<any>({});

  useLoad(() => {
    getSchemaConfig();
  });

  useEffect(() => {
    if (detailId && schema && fullDict) {
      Taro.setNavigationBarTitle({
        title: '编辑线索'
      });
      loadDetail(schema);
    }
  }, [schema, detailId, fullDict]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryDetail({ id: detailId });
      const result = res?.data?.extra ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1101000': result.leadsInfo ?? {},
          '1102000': result.contactsInfo ?? {}
        },
        fullDict
      );
      setFormValue(newValue);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: detailId ? '1101000,1102000,1104000' : '1101000,1102000',
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const sourceSchema: API.Common.SchemaConfig[] = [...filterEmptyBlock(blockToSchema(res.data.records, 'form'))];

      const newSchema: API.Common.SchemaConfig[] =
        sourceSchema
          .filter((item) => item.name !== 1104000)
          ?.map((item) => {
            const schemaItem = { ...item };
            if (item.name === '1104000,follow_content') {
              schemaItem.title = '';
              schemaItem['x-component-props']!.reqParams = {
                leadsId: detailId
              };
            }
            return schemaItem;
          }) ?? [];

      if (!detailId) {
        const taskSchema =
          sourceSchema
            .find((item) => item.name === 1104000)
            ?.properties?.filter((item) => item.blockCode === 1104000 && item.name !== '1104000,task_status')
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

        newSchema.push({
          name: 'follow',
          title: '跟进任务',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'isCreateLastFollow',
              title: '创建下次跟进任务',
              'x-decorator': 'FormItem',
              'x-decorator-props': {},
              'x-component': 'Switch',
              'x-component-props': {}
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
        });
      }

      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const fixedField = ['isCreateLastFollow', 'notifyPersons'];
      const leadsInfoExtJson: any = [];
      const contactsInfoExtJson: any = [];
      const followTaskInfoExtJson: any = [];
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

      const params = {
        leadsInfo: {
          id: detailId,
          companyName: result['1101000,company_name'] || '',
          source: result['1101000,source']?.[0]?.dataKey,
          status: result['1101000,status']?.[0]?.dataKey,
          extJson: JSON.stringify(leadsInfoExtJson)
        },
        contactsInfo: {
          name: result['1102000,name'] || '',
          roleType: result['1102000,role_type']?.[0]?.dataKey,
          phone: result['1102000,phone'] || '',
          email: result['1102000,email'] || '',
          extJson: JSON.stringify(contactsInfoExtJson)
        },
        followTaskInfo: {}
      };

      if (result['isCreateLastFollow'] && !detailId) {
        params.followTaskInfo = {
          followContent: result['1104000,task_content'] || '',
          followTime: result['1104000,follow_time'] || '',
          followUpId: result['1104000,follow_up']?.[0]?.dataKey,
          followUpName: result['1104000,follow_up']?.[0]?.dataValue,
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

      await saveOrUpdate(params);
      Taro.showToast({
        title: '保存成功',
        icon: 'none'
      });
      setData('clueNeedRefresh', {});
      Taro.navigateBack();
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm defaultValue={formValue} schema={schema} onChange={handleSubmit}></SchemaForm>
    </View>
  );
};

export default Page;
