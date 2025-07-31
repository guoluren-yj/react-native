import { Button } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { DATE_FORMAT, DATE_TIME_FORMAT, DATE_TIME_MINUTE_FORMAT, formatToMinute } from '@/utils/date-util';
import { getTextByDict, mappingFilterMulti } from '@/utils/tools';

import Attachments from '@/components/attachments';
import StarRating from '@/components/star-rating';

import styles from './index.module.scss';

type ComponentProps = {
  schema: API.Common.SchemaConfig[];
  /** 原租户字典 */
  tenantFullDict?: any;
  noBorder?: Boolean;
  schemaValue?: any;
};

const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { schema, tenantFullDict, noBorder = false, schemaValue = {} } = props;

  const renderFormItem = (schemaRow: API.Common.SchemaConfig, isLast: boolean) => {
    let formComponent = null;

    if (schemaRow['x-component']?.includes('Dict') && !formComponent) {
      const isMulti = schemaRow['x-component']?.includes('Multi');
      if (isMulti) {
        formComponent =
          mappingFilterMulti(
            (tenantFullDict || fullDict)[schemaRow['x-component-props']?.metaValue],
            `${schemaValue[schemaRow.name]}`
          ) || '-';
      } else {
        formComponent =
          getTextByDict(
            (tenantFullDict || fullDict)[schemaRow['x-component-props']?.metaValue],
            `${schemaValue[schemaRow.name]}`
          ) || '-';
      }
    }

    if (schemaRow['x-component']?.includes('Select') && !formComponent) {
      const isMulti = schemaRow['x-component']?.includes('Multi');
      if (isMulti) {
        formComponent =
          schemaValue[schemaRow.name]
            ?.map((item: any) => {
              return item[schemaRow['x-component-props']?.keyName ?? 'dataKey'];
            })
            ?.join(',') ?? '-';
      } else {
        formComponent = schemaValue[schemaRow.name] ?? '-';
      }
    }

    if (schemaRow['x-component']?.includes('Input') && !formComponent) {
      formComponent =
        typeof schemaValue[schemaRow.name] === 'string'
          ? schemaValue[schemaRow.name].trim()
          : (schemaValue[schemaRow.name] ?? '-');
    }

    if (schemaRow['x-component']?.includes('DatePicker') && !formComponent) {
      const COMPONENT_TO_PRECISION: any = {
        'DatePicker.Time': 'minute'
      };

      const FORMAT_MAP: any = {
        day: DATE_FORMAT,
        minute: DATE_TIME_MINUTE_FORMAT,
        second: DATE_TIME_FORMAT
      };

      const precision =
        schemaRow['x-component-props']?.precision || COMPONENT_TO_PRECISION[schemaRow['x-component']] || 'day';

      formComponent = schemaValue[schemaRow.name]
        ? formatToMinute(schemaValue[schemaRow.name], FORMAT_MAP[precision])
        : '-';
    }

    if (schemaRow['x-component-props']?.metaType === 'star') {
      formComponent = <StarRating disabled value={schemaValue[schemaRow.name]} />;
    }

    if (schemaRow['x-component']?.includes('attachments') && !formComponent) {
      formComponent = <Attachments data={schemaValue[schemaRow.name]} />;
    }

    return (
      <View className={`${styles['component__list-item']} bg-white`} key={schemaRow.name}>
        <View
          className={`flex flex-row justify-between ${noBorder || isLast ? '' : 'line-bottom'} items-center ${styles['component__list-item-content']}`}
        >
          <Text className='text-tip'>{schemaRow.title || ''}</Text>
          <View
            className={`text-subtitle ml-24 ${styles['component__list-item-rigth-text']} flex flex-row justify-end items-end`}
          >
            {formComponent || '-'}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      {schema?.map((item, idx: number) => renderFormItem(item, idx === schema?.length - 1 && schema?.length != 1))}
    </View>
  );
};

export default Component;
