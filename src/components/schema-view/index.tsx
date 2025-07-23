import { Text, View } from '@tarojs/components';
import React, { useState } from 'react';

import CardTitle from '@/components/card-title';
import StarRating from '@/components/star-rating';

import styles from './index.module.scss';

const Page = (props: { schema: any; noBorder?: Boolean; schemaValue?: any }) => {
  const { schema, noBorder, schemaValue = {} } = props;

  const renderFormItem = (schemaRow: any, index: number) => {
    let formComponent = null;
    const renderText = (data: any, customRender?: any) => {
      return (
        <View className={`${styles['component__list-item']} bg-white`}>
          <View className={`flex flex-row justify-between ${noBorder ? '' : 'line-bottom'} items-center`}>
            <Text className='text-tip'>{data.title}</Text>
            <Text className='text-subtitle'>{customRender || schemaValue[schemaRow.name] || '-'}</Text>
          </View>
        </View>
      );
    };

    switch (schemaRow['x-component']) {
      case 'Input':
        formComponent = renderText(schemaRow);
        break;
      case 'Input.TextArea':
        formComponent = renderText(schemaRow);
        break;
      case 'Checkbox.Tag.Single':
        formComponent = renderText(schemaRow);
        break;
      case 'DatePicker.Time':
        formComponent = renderText(schemaRow);
        break;
    }

    if (schemaRow.name === 'star_rating') {
      formComponent = renderText(schemaRow, <StarRating disabled value={schemaValue[schemaRow.name]} />);
    }

    return <View key={index}>{formComponent}</View>;
  };

  return (
    <View className={`${styles['component']}`}>
      {schema?.map((item: any, index: number) => renderFormItem(item, index))}
    </View>
  );
};

export default Page;
