import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { blockToSchema, flatSchema } from '@/utils/schema';
import { getData, resetData, setData } from '@/utils/transform';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaFilter from '@/components/schema-filter';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { t } = useTranslation(['clue', 'common']);
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const formRef = useRef<any>(null);

  useLoad(() => {
    Taro.setNavigationBarTitle({
      title: t('manage.filter.title')
    });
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
          title: t('manage.filter.classify.title'),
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
          title: t('manage.filter.belonger.title'),
          'x-decorator': 'FormItem',
          'x-component': 'FormGrid',
          properties: [
            {
              name: 'searchUserIds',
              title: t('manage.filter.searchUserIds.title'),
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                metaType: 'url',
                metaValue: '/tenant/getTenantEmployee',
                title: t('manage.filter.searchUserIds.title'),
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'jump',
                selectConfig: {
                  title: t('manage.filter.searchUserIds.title'),
                  pageUrl: '/pages/common/select-personnel/index',
                  url: '/tenant/getTenantEmployee',
                  name: 'searchUserIds',
                  params: {
                    onJob: 0
                  }
                }
              }
            },
            {
              name: 'groupCodes',
              title: t('manage.filter.groupCodes.title'),
              'x-decorator': 'FormItem',
              'x-component': 'Select.Multi',
              'x-component-props': {
                title: t('manage.filter.groupCodes.title'),
                placeholder: t('common:schema.select.placeholder'),
                selectMode: 'treeModal',
                selectConfig: {
                  title: t('manage.filter.groupCodes.title'),
                  name: 'groupCodes'
                }
              }
            }
          ]
        },
        {
          name: 'lastFollow',
          title: t('manage.filter.lastFollow.title'),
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
