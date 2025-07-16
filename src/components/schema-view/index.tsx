import { Text, View } from '@tarojs/components';
import React, { useState } from 'react';

import CardTitle from '@/components/card-title';

import styles from './index.module.scss';

const Page = (props: { schema: any; noBorder?: Boolean }) => {
  const { schema, noBorder } = props;

  const renderFormItem = (schemaRow: any) => {
    let formComponent = null;
    const renderText = (data: any, customRender?: any) => {
      return (
        <View className='bg-white'>
          <View className={`flex flex-row justify-between ps-16 ${noBorder ? '' : 'line-bottom'}`}>
            <Text className='text-tip'>{data.title}</Text>
            <Text className='text-subtitle'>{customRender || '-'}</Text>
          </View>
        </View>
      );
    };

    switch (schemaRow['x-component']) {
      case 'Card.title':
        formComponent = <CardTitle text={schemaRow.title} />;
        break;
      case 'Star.level':
        formComponent = renderText(
          schemaRow,
          <View className='flex flex-row'>
            <Text>☆☆☆</Text>
            <Text className='text-yellow'>☆☆</Text>
          </View>
        );
        break;
      case 'text':
        formComponent = renderText(schemaRow);
        break;
    }

    return <View key={schemaRow.name}>{formComponent}</View>;
  };

  return (
    <View className={`${styles['component']}`}>
      {Object.keys(schema).map((key) => {
        return renderFormItem(schema[key]);
      })}
    </View>
  );
};

export default Page;
