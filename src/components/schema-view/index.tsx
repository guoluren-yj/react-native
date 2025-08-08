import baseStyles from '@/styles/base-rn';
import { Text, View } from '@tarojs/components';
import React, { useMemo } from 'react';
import LinearGradientStyle from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { DATE_FORMAT, DATE_TIME_FORMAT, DATE_TIME_MINUTE_FORMAT, formatToMinute } from '@/utils/date-util';
import { getTextByDict, mappingFilterMulti, pxTransformNumber } from '@/utils/tools';

import Attachments from '@/components/attachments';
import StarRating from '@/components/star-rating';

import styles from './index.module.scss';

type ComponentProps = {
  schema: API.Common.SchemaConfig[];
  /** 原租户字典 */
  tenantFullDict?: any;
  noBorder?: Boolean;
  schemaValue?: any;
  noShadow?: Boolean;
  itemMinHeight?: number;
};

const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { noShadow, schema, tenantFullDict, noBorder = false, schemaValue = {}, itemMinHeight } = props;

  /** 字典 */
  const mergeFullDict = useMemo(() => {
    return tenantFullDict || fullDict || [];
  }, [tenantFullDict, fullDict]);

  const renderFormItem = (schemaRow: API.Common.SchemaConfig, isLast: boolean) => {
    let formComponent = null;

    // 枚举
    if (schemaRow['x-component']?.includes('Dict') && !formComponent) {
      const isMulti = schemaRow['x-component']?.includes('Multi');
      const labelName = schemaRow['x-component-props']?.keyName ?? 'dataValue';
      if (isMulti) {
        formComponent =
          mappingFilterMulti(
            mergeFullDict[schemaRow['x-component-props']?.metaValue],
            `${schemaValue[schemaRow.name]}`
          ) || '-';
      } else {
        const value = Array.isArray(schemaValue[schemaRow.name])
          ? schemaValue[schemaRow.name]?.[0]?.[labelName]
          : schemaValue[schemaRow.name];
        formComponent =
          getTextByDict(mergeFullDict[schemaRow['x-component-props']?.metaValue], `${value ?? ''}`) ?? '-';
      }
    }

    // 选择
    if (schemaRow['x-component']?.includes('Select') && !formComponent) {
      const isMulti = schemaRow['x-component']?.includes('Multi');
      const labelName = schemaRow['x-component-props']?.keyName ?? 'dataValue';
      if (isMulti) {
        formComponent =
          schemaValue[schemaRow.name]
            ?.map((item: any) => {
              return item[labelName];
            })
            ?.join(',') ?? '-';
      } else {
        const value = Array.isArray(schemaValue[schemaRow.name])
          ? schemaValue[schemaRow.name]?.[0]?.[labelName]
          : schemaValue[schemaRow.name];
        formComponent = value ?? '-';
      }
    }

    // 输入框
    if (schemaRow['x-component']?.includes('Input') && !formComponent) {
      formComponent =
        typeof schemaValue[schemaRow.name] === 'string'
          ? schemaValue[schemaRow.name].trim()
          : (schemaValue[schemaRow.name] ?? '-');
    }

    // 时间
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

    // 等级 星星
    if (schemaRow['x-component-props']?.metaType === 'star') {
      formComponent = <StarRating disabled value={schemaValue[schemaRow.name]} />;
    }

    // 文件
    if (schemaRow['x-component']?.includes('attachments') && !formComponent) {
      formComponent = <Attachments data={schemaValue[schemaRow.name]} />;
    }
    return (
      <View className={`${styles['component__list-item']} bg-white`} key={`${schemaRow.name}${new Date().getTime()}`}>
        <View
          className={`flex flex-row justify-between ${noBorder || isLast ? '' : 'line-bottom'} items-center ${styles['component__list-item-content']}`}
          style={{
            minHeight: pxTransformNumber(itemMinHeight || 88)
          }}
        >
          <Text className='text-tip' style={{ maxWidth: pxTransformNumber(300) }}>
            {schemaRow.title || ''}
          </Text>
          <View
            className={`text-subtitle ml-24 ${styles['component__list-item-rigth-text']} flex flex-row justify-end items-end`}
            style={{ maxWidth: pxTransformNumber(420) }}
          >
            {formComponent || formComponent === 0 ? formComponent : '-'}
          </View>
        </View>
      </View>
    );
  };

  return (
    <LinearGradientStyle
      {...baseStyles.linearGradientShadowProps}
      style={{
        padding: noShadow ? 0 : pxTransformNumber(baseStyles.linearGradientShadowProps.padding),
        minHeight: pxTransformNumber(schema.length * ((itemMinHeight || 88) + 2))
      }}
      className='rounded-12'
    >
      <View className={`${styles['component']} rounded-12`}>
        {schema?.map((item, idx: number) => renderFormItem(item, idx === schema?.length - 1 && schema?.length != 1))}
      </View>
    </LinearGradientStyle>
  );
};

export default Component;
