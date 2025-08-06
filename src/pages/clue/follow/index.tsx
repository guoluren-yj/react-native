import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { getDateTiem } from '@/utils/date-util';
import { blockToSchema, formatSchemaToValue, mergeSchema } from '@/utils/schema';
import { getTextByDict } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { addFollowUpRecord } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaForm from '@/components/schema-form';

import styles from './index.module.scss';

/** 创建区块 */
const CREATE_BLOCK = '1101000,1102000,1104000';
/** 固定字段 */
const FIXED_FIELD = [
  '1101000,companyName',
  '1101000,status',
  '1104000,isCreateLastFollow',
  '1104000,notifyPersons',
  '1104000,followUp',
  '1103000,attachmentVOList'
];

type PageProps = {
  clientId?: string;
  clientName?: string;
  clientStatus?: string;
  from?: 'changeTaskStatus';
};

const Page: React.FC = () => {
  const user = useSelector((state: RootState) => state.user);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { t } = useTranslation(['clue', 'common']);

  const pageRouter = useRouter<PageProps>();
  const { clientId = '', clientName = '', clientStatus = '', from } = pageRouter.params;

  const formRef = useRef<any>(null);
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [defaultValue, setDefaultValue] = useState({});

  const fixedSchema: API.Common.SchemaConfig[] = [
    {
      name: 1101000,
      title: '',
      type: 'void',
      'x-decorator': 'FormItem',
      'x-component': 'FormGrid',
      properties: [
        {
          name: '1101000,companyName',
          title: t('follow.add.companyName.title'),
          'x-decorator': 'FormItem',
          'x-component': 'Select.Single',
          'x-component-props': {
            metaType: 'url',
            metaValue: '/tenantLeads/pageList',
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            selectConfig: {
              hideRole: true,
              hidePhone: true,
              searchKey: 'companyName',
              title: t('follow.add.companyName.componentProps.selectConfig.title'),
              url: '/tenantLeads/pageList',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1101000,companyName',
              params: {
                isTransformCustomer: 0
              }
            }
          },
          'x-validator': [{ required: true, message: t('follow.add.companyName.validator.requiredMessage') }]
        },
        {
          name: '1101000,status',
          title: t('follow.add.status.title'),
          type: 'Array<string | number>',
          'x-decorator': 'FormItem',
          'x-component': 'Select.Single',
          'x-component-props': {
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'modal',
            metaType: 'enum',
            metaValue: 'crm.leads.status'
          },
          'x-validator': [{ required: true, message: t('follow.add.status.validator.requiredMessage') }]
        }
      ]
    }
  ];

  const mergeSchemaConfig: any = [
    {
      blockCode: 1103000,
      title: '',
      filterFeild: ['1103000,contacts_id'],
      pushFeild: [
        {
          name: '1103000,attachmentVOList',
          title: t('follow.add.attachmentVOList.title'),
          'x-decorator': 'FormItem',
          'x-decorator-props': { help: t('follow.add.attachmentVOList.decoratorProps.help'), helpAlign: 'right' },
          'x-component': 'Upload',
          'x-component-props': {
            max: 5,
            fileTypeKey: 'fileTypeDesc'
          }
        }
      ],
      editFeild: [
        {
          name: '1103000,follow_time',
          'x-component-props': {
            maxDateQuick: 'Today',
            precision: 'minute'
          }
        }
      ]
    },
    {
      blockCode: 1104000,
      filterFeild: ['1104000,task_status'],
      unshiftFeild: [
        {
          name: '1104000,isCreateLastFollow',
          title: t('follow.add.isCreateLastFollow.title'),
          type: 'string',
          'x-decorator': 'FormItem',
          'x-component': 'Switch'
        }
      ],
      editFeild: [
        {
          name: '1104000,follow_time',
          'x-component-props': {
            minDateQuick: 'Today',
            precision: 'minute'
          }
        }
      ],
      pushFeild: [
        {
          name: '1104000,followUp',
          title: t('follow.add.followUp.title'),
          'x-decorator': 'FormItem',
          'x-component': 'Select.Single',
          'x-component-props': {
            metaType: 'url',
            metaValue: '/tenant/getTenantEmployee',
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            selectConfig: {
              title: t('follow.add.followUp.componentProps.selectConfig.title'),
              url: '/tenant/getTenantEmployee',
              pageUrl: '/pages/common/select-personnel/index',
              name: '1104000,followUp'
            }
          },
          'x-validator': [{ required: true, message: t('follow.add.followUp.validator.requiredMessage') }],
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
          title: t('follow.add.notifyPersons.title'),
          'x-decorator': 'FormItem',
          'x-decorator-props': { help: t('follow.add.notifyPersons.decoratorProps.help') },
          'x-component': 'Select.Multi',
          'x-component-props': {
            metaType: 'url',
            metaValue: '/tenant/getTenantEmployee',
            labelKey: 'notifyPersonName',
            valueKey: 'notifyPersonId',
            placeholder: t('common:schema.select.placeholder'),
            selectMode: 'jump',
            selectConfig: {
              title: t('follow.add.notifyPersons.componentProps.selectConfig.title'),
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
      title: t('follow.add.title')
    });
    setDefaultValue({
      '1103000,follow_time': getDateTiem(),
      '1104000,followUp': [{ dataKey: user?.userInfo.userId, dataValue: user?.userInfo.userName }],
      '1101000,companyName': clientId ? [{ dataKey: clientId, dataValue: clientName }] : undefined,
      '1101000,status': clientStatus
        ? [{ dataKey: clientStatus, dataValue: getTextByDict(fullDict['crm.leads.status'], `${clientStatus}`) }]
        : []
    });
    getSchemaConfig();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: '1103000,1104000',
        isEditor: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const newSchema: API.Common.SchemaConfig[] =
        mergeSchema(blockToSchema(res.data.records, 'form'), mergeSchemaConfig) ?? [];

      newSchema?.splice(1, 0, ...fixedSchema);

      newSchema?.forEach((item) => {
        if (item.name === 1101000) {
          if (clientId) {
            item?.properties?.forEach((sub) => {
              if (sub.name === '1101000,companyName' && sub['x-component-props']) {
                sub['x-component-props'].disabled = true;
              }
            });
          }
        }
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
      const formatValues = formatSchemaToValue(schema, result, FIXED_FIELD);

      const params: any = {
        ...formatValues,
        leadsInfo: {
          ...formatValues.leadsInfo,
          id: formatValues.leadsInfo['companyName']?.personId ?? '',
          companyName: formatValues.leadsInfo['companyName']?.personName ?? ''
        }
      };
      if (formatValues.followTaskInfo['isCreateLastFollow'] !== 1) {
        params.followTaskInfo = {
          isCreateLastFollow: 0
        };
      }
      await addFollowUpRecord(params);

      if (from === 'changeTaskStatus') {
        setData('taskDetailStatusToComplete', true);
      }
      Taro.showToast({
        title: t('common:message.saveSuccess'),
        icon: 'none',
        mask: true
      });
      setTimeout(() => {
        Taro.navigateBack();
      }, 1500);
    } catch (error) {
      Taro.hideLoading();
      console.info(error);
    }
  };

  /** 表单改变 */
  const handleFormChange = (changedValues: any) => {
    if (changedValues['1101000,companyName']?.[0]?.status != null) {
      const status = changedValues['1101000,companyName']?.[0]?.status;
      formRef.current?.setFieldValue('1101000,status', [
        {
          dataValue: getTextByDict(fullDict['crm.leads.status'], `${status}`),
          dataKey: status
        }
      ]);
    }
  };

  return (
    <View className={`${styles['page']} line-top`}>
      <SchemaForm
        ref={formRef}
        defaultValue={defaultValue}
        schema={schema}
        onChange={handleSubmit}
        onValuesChange={handleFormChange}
      ></SchemaForm>
    </View>
  );
};

export default Page;
