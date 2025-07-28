import { Button } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { PKS_CLUE_CLIENT } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import {
  blockToSchema,
  filterEmptyBlock,
  formatSchemaToValue,
  formatValueToSchema,
  getApiFieldByBlockCode
} from '@/utils/schema';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { queryDetail, saveOrUpdate } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

type PageProps = {
  /** 编辑时入参 */
  detailId?: string;
};

/** 创建区块 */
const CREATE_BLOCK = '1101000,1102000,1104000';
/** 编辑区块 */
const EDIT_BLOCK = '1101000,1102000';
/** 固定字段 */
const FIXED_FIELD = ['1104000,isCreateLastFollow', '1104000,notifyPersons'];

const Page: React.FC = () => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { detailId = '' } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<any>({});
  const [visible, setVisible] = useState<any>(null);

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
      const result: any = res?.data?.extra ?? {};
      const values: any = {};
      EDIT_BLOCK.split(',').forEach((item) => {
        values[item] = result[getApiFieldByBlockCode(item)] ?? {};
      });
      const newValue = formatValueToSchema(schemaConfig, values, fullDict);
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
        blockCode: detailId ? EDIT_BLOCK : CREATE_BLOCK,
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
                  url: '/tenant/getTenantEmployee',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: '1104000,follow_up'
                };
              }
              schemaItem['x-reactions'] = {
                dependencies: {
                  property: 'value',
                  source: '1104000,isCreateLastFollow',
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
          name: 1104000,
          title: '跟进任务',
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: '1104000,isCreateLastFollow',
              title: '创建下次跟进任务',
              'x-decorator': 'FormItem',
              'x-component': 'Switch'
            },
            ...taskSchema,
            {
              name: '1104000,notifyPersons',
              title: '通知人员',
              'x-decorator': 'FormItem',
              'x-decorator-props': { help: '任务创建成功后将以系统消息通知用户' },
              'x-component': 'Select.Multi',
              'x-component-props': {
                metaType: 'url',
                metaValue: '/tenant/getTenantEmployee',
                placeholder: '请选择',
                selectMode: 'jump',
                selectConfig: {
                  title: '选择',
                  url: '/tenant/getTenantEmployee',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: '1104000,notifyPersons'
                },
                labelKey: 'notifyPersonName',
                valueKey: 'notifyPersonId'
              },
              'x-reactions': {
                dependencies: {
                  property: 'value',
                  source: '1104000,isCreateLastFollow',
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

      newSchema?.forEach((item) => {
        item.properties?.forEach((sub) => {
          if (detailId && sub.name === '1101000,company_name' && sub['x-component-props']) {
            sub['x-component-props'].reqParams = {
              leadsId: detailId
            };
          }
        });
      });

      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      const params = formatSchemaToValue(schema, result, FIXED_FIELD);
      if (detailId && params?.leadsInfo) {
        params.leadsInfo.id = detailId;
      }
      const res = await saveOrUpdate(params);
      if (res?.data?.records?.length) {
        setVisible(res.data.records);
      } else {
        Taro.showToast({
          title: '保存成功',
          icon: 'none'
        });
        setData('clueNeedRefresh', {});
      }
      Taro.navigateBack();
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm defaultValue={formValue} schema={schema} onChange={handleSubmit}></SchemaForm>

      {visible && (
        <ScrollView style={{ maxHeight: pxTransformNumber(600) }}>
          {[...visible].map((item: any) => {
            return (
              <View className='mt-10 line-bottom ps-16' key={item.companyName}>
                <Text className='text-hint mb-10'>类型: {getTextByDict(PKS_CLUE_CLIENT, `${item.type}`)}</Text>
                <View className='flex flex-row justify-between items-center mb-10'>
                  <Text className='text-btn'>{item.companyName || ''}</Text>
                  <Text className='text-hint'>{getTextByDict(fullDict['crm.leads.status'], `${item.status}`)}</Text>
                </View>
                <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                  <Text className='text-hint'>最后跟进: {formatToMinute(item.lastFollowTime)}</Text>
                </View>
                <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                  <Text className='text-hint mt-10'>归属: {item.followUpName || ''}</Text>
                </View>
                <View style={{ width: pxTransformNumber(430) }}>
                  <Text>最后跟进内容：{item.lastFollowContent || ''}</Text>
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
};

export default Page;
