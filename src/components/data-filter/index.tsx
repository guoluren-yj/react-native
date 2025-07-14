import { Checkbox, Form } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import React from 'react';

import CheckboxTag from '@/components/checkbox-tag';

import usePageModel from './model';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { schema, form } = usePageModel();

  const renderFormItem = (schemaRow: any) => {
    let formComponent = null;
    switch (schemaRow['x-component']) {
      case 'Checkbox.Tag':
        formComponent = (
          <CheckboxTag
            // value={form.getFieldValue(schemaRow.name)}
            options={schemaRow.enum}
            // onChange={(value) => {
            //   form.setFieldValue(schemaRow.name, value);
            // }}
          />
        );
        break;
      case 'Select':
        // formComponent = <Select options={schemaRow.enum} />;

        break;
    }

    return (
      <Form.Item label={schemaRow.title} key={schemaRow.name}>
        {formComponent}
      </Form.Item>
    );
  };

  return (
    <View className={styles['component']}>
      <Form form={form}>
        {Object.keys(schema).map((key) => {
          return renderFormItem(schema[key]);
        })}
      </Form>
    </View>
  );
};

export default Page;
