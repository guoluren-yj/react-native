import { View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { formatToDate, isStartTimeLimitEndTime } from '@/utils/date-util';
import { blockToSchema, flatSchema } from '@/utils/schema';
import { getData, resetData, setData } from '@/utils/transform';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaFilter from '@/components/schema-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { t } = useTranslation(['client', 'common']);
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const formRef = useRef<any>(null);

  useEffect(() => {
    Taro.setNavigationBarTitle({
      title: t('navigationBarTitleText.listFilter')
    });
  }, []);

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
          title: t('client.listFilter.customerType'),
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
          title: t('client.listFilter.customerStatus'),
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox.Tag.Single',
          'x-component-props': {
            allKey: null
          },
          enum: [
            {
              dataValue: t('client.listFilter.all'),
              dataKey: '-1'
            },
            {
              dataValue: t('client.listFilter.unactivated'),
              dataKey: '0'
            },
            {
              dataValue: t('client.listFilter.activated'),
              dataKey: '1'
            }
          ]
        },
        {
          name: 'belonger',
          title: t('client.listFilter.belonger'),
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'searchUserIds',
              title: t('client.listFilter.specifyPerson'),
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                title: t('client.listFilter.specifyPerson'),
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                selectConfig: {
                  title: t('common:schema.select.placeholder'),
                  url: '/tenant/getTenantEmployee',
                  pageUrl: '/pages/common/select-personnel/index',
                  name: 'searchUserIds',
                  params: {
                    onJob: 0
                  }
                }
              }
            },
            {
              name: 'groupCodes',
              title: t('client.listFilter.specifyDepartment'),
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                title: t('client.listFilter.specifyDepartment'),
                placeholder: t('common:schema.select.placeholder'),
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
          title: t('client.listFilter.lastFollowTime'),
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
          title: t('common:message.startDateCannotExceedEndDate'),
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
