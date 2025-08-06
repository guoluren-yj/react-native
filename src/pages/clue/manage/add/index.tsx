import { Modal } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { PKS_CLUE_CLIENT } from '@/constants/dictionaries';
import type { RootState } from '@/store';
import { formatToMinute, getDateTiem } from '@/utils/date-util';
import {
  blockToSchema,
  filterEmptyBlock,
  formatSchemaToValue,
  formatValueToSchema,
  getApiFieldByBlockCode,
  mergeSchema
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
const FIXED_FIELD = ['1104000,isCreateLastFollow', '1104000,notifyPersons', '1104000,followUp'];

const Page: React.FC = () => {
  const { t } = useTranslation(['clue', 'common']);
  const user = useSelector((state: RootState) => state.user);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { detailId = '' } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [formValue, setFormValue] = useState<any>({});
  const [duplicateVisible, setDuplicateVisible] = useState<any>(null);

  const mergeSchemaConfig: any = [
    {
      blockCode: 1101000,
      editFeild: [
        {
          name: '1101000,company_name',
          'x-component-props': {
            reqParams: {
              leadsId: detailId
            }
          }
        }
      ]
    },
    {
      blockCode: 1104000,
      filterFeild: ['1104000,task_status'],
      editFeild: [
        {
          name: '1104000,follow_time',
          'x-component-props': {
            minDateQuick: 'Today',
            precision: 'minute'
          }
        }
      ],
      unshiftFeild: [
        {
          name: '1104000,isCreateLastFollow',
          title: t('manage.add.isCreateLastFollow.title'),
          type: 'string',
          'x-decorator': 'FormItem',
          'x-component': 'Switch'
        }
      ],
      pushFeild: [
        {
          name: '1104000,followUp',
          title: t('manage.add.followUp.title'),
          'x-decorator': 'FormItem',
          'x-validator': [{ required: true, message: t('manage.add.followUp.validator.requiredMessage') }],
          'x-component': 'Select.Single',
          'x-component-props': {
            metaType: 'url',
            metaValue: '/tenant/getTenantEmployee',
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            selectConfig: {
              title: t('manage.add.followUp.componentProps.selectConfig.title'),
              url: '/tenant/getTenantEmployee',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1104000,followUp'
            }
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
        },
        {
          name: '1104000,notifyPersons',
          title: t('manage.add.notifyPersons.title'),
          'x-decorator': 'FormItem',
          'x-decorator-props': { help: t('manage.add.notifyPersons.decoratorProps.help') },
          'x-component': 'Select.Multi',
          'x-component-props': {
            metaType: 'url',
            metaValue: '/tenant/getTenantEmployee',
            labelKey: 'notifyPersonName',
            valueKey: 'notifyPersonId',
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            selectConfig: {
              title: t('manage.add.notifyPersons.componentProps.selectConfig.title'),
              url: '/tenant/getTenantEmployee',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1104000,notifyPersons'
            }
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
    }
  ];

  useLoad(() => {
    Taro.setNavigationBarTitle({
      title: t('manage.add.title')
    });
    if (!detailId) {
      setFormValue({
        '1104000,followUp': [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }],
        '1104000,follow_time': getDateTiem()
      });
    }
    getSchemaConfig();
  });

  useEffect(() => {
    if (detailId && schema?.length && fullDict) {
      Taro.setNavigationBarTitle({
        title: t('manage.edit.title')
      });
      loadDetail(schema);
    }
  }, [schema, detailId, fullDict]);

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryDetail({ id: detailId });
      const result: any = res?.data?.extra ?? {};
      const values: any = {};
      EDIT_BLOCK.split(',').forEach((item) => {
        values[item] = result[getApiFieldByBlockCode(item)] ?? {};
      });
      const newValue = formatValueToSchema(schemaConfig, values, fullDict);
      setFormValue({
        ...newValue,
        '1104000,followUp': newValue['1104000,followUp']
          ? newValue['1104000,followUp']
          : [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }],
        '1104000,follow_time': newValue['1104000,followUp'] ? newValue['1104000,followUp'] : getDateTiem()
      });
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

      const newSchema: API.Common.SchemaConfig[] =
        mergeSchema(filterEmptyBlock(blockToSchema(res.data.records, 'form')), mergeSchemaConfig) ?? [];

      newSchema?.forEach((item) => {
        if (item.name === 1104000) {
          item?.properties?.forEach((sub) => {
            if (sub.name !== '1104000,isCreateLastFollow') {
              sub['x-reactions'] = {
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
            }
          });
        }
      });

      setSchema(newSchema);
    } catch (error) {
      console.info(error);
    }
  };

  /** 提交 */
  const handleSubmit = async (result: any) => {
    try {
      Taro.showLoading({
        title: t('common:message.saveLoading'),
        mask: true
      });
      const params = formatSchemaToValue(schema, result, FIXED_FIELD);
      if (detailId && params?.leadsInfo) {
        params.leadsInfo.id = detailId;
      }
      const res = await saveOrUpdate(params);

      if (res?.data?.records?.length) {
        Taro.hideLoading();
        setDuplicateVisible(res.data.records);
        return;
      }

      Taro.showToast({
        title: t('common:message.saveSuccess'),
        icon: 'none',
        duration: 1500,
        mask: true
      });
      setData('clueNeedRefresh', {});
      setTimeout(() => {
        Taro.navigateBack();
      }, 1500);
    } catch (error) {
      Taro.hideLoading();
      console.info(error);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm defaultValue={formValue} schema={schema} onChange={handleSubmit}></SchemaForm>

      {!!duplicateVisible && (
        <Modal
          title={t('manage.add.duplicateResult')}
          transparent
          maskClosable
          visible={duplicateVisible}
          footer={[
            {
              text: t('common:button.iSee'),
              onPress: () => {
                setDuplicateVisible(false);
              }
            }
          ]}
        >
          <ScrollView style={{ maxHeight: pxTransformNumber(600) }}>
            {[...duplicateVisible].map((item: any) => {
              return (
                <View className='mt-10 line-bottom ps-16' key={item.companyName}>
                  <Text className='text-hint mb-10'>
                    {t('manage.add.duplicateModal.type')}: {getTextByDict(PKS_CLUE_CLIENT, `${item.type}`)}
                  </Text>
                  <View className='flex flex-row justify-between items-center mb-10'>
                    <Text className='text-btn'>{item.companyName || ''}</Text>
                    <Text className='text-hint'>
                      {item?.type == '1'
                        ? getTextByDict(fullDict['crm.leads.status'], `${item.status}`) || '-'
                        : getTextByDict(fullDict['crm.customer.stage'], `${item.stage}`) || '-'}
                    </Text>
                  </View>
                  <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                    <Text className='text-hint'>
                      {t('manage.add.duplicateModal.lastFollow')}: {formatToMinute(item.lastFollowTime)}
                    </Text>
                  </View>
                  <View className='flex flex-row justify-between items-center mb-10 flex-wrap'>
                    <Text className='text-hint mt-10'>
                      {t('manage.add.duplicateModal.belong')}: {item.followUpName || ''}
                    </Text>
                  </View>
                  <View>
                    <Text style={{ width: pxTransformNumber(430) }} numberOfLines={1}>
                      {t('manage.add.duplicateModal.lastFollowContent')}：{item.lastFollowContent || ''}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </Modal>
      )}
    </View>
  );
};

export default Page;
