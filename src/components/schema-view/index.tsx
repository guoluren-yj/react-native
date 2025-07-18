import { Text, View } from '@tarojs/components';
import React, { useRef, useState } from 'react';

import CardTitle from '@/components/card-title';
import StarRating from '@/components/star-rating';

import styles from './index.module.scss';

type Props = {
  schema: any; // 配置
  schemaValue?: any; // 数据
  noBorder?: Boolean; // 下划线
  noCardTitle?: boolean; // title
  aggregationFeild?: string[]; // 聚合字段自定义
  module?: string;
};

const Page = (props: Props) => {
  const { schema, noBorder, schemaValue = {}, noCardTitle, aggregationFeild } = props;

  // 聚合字段只展示自定义的字段 并且只渲染一次
  const aggregationSchemaRef = useRef(null);

  const renderFormItem = (SchemaConfig: any) => {
    return SchemaConfig?.map((schemaRow: any) => {
      let formComponent = null;
      const renderText = (data: any, customRender?: any) => {
        return (
          <View className='bg-white'>
            <View className={`flex flex-row justify-between ps-16 ${noBorder ? '' : 'line-bottom'}`}>
              <Text className='text-tip'>{data.title}</Text>
              <Text className='text-subtitle'>{customRender || schemaValue[data.name] || '-'}</Text>
            </View>
          </View>
        );
      };

      switch (schemaRow['x-component']) {
        case 'StarRating':
          formComponent = renderText(schemaRow, <StarRating disabled value={schemaValue[schemaRow.name]} />);
          break;
        case 'Text':
          formComponent = renderText(schemaRow);
          break;
      }

      return <View key={schemaRow.name}>{formComponent}</View>;
    });
  };

  return (
    <View className={`${styles['component']}`}>
      {Object.keys(schema).map((key) => {
        return (
          <View key={key}>
            {!noCardTitle && <CardTitle text={schema[key]?.title} />}
            {renderFormItem(schema[key].properties)}
          </View>
        );
      })}
    </View>
  );
};

export default Page;
