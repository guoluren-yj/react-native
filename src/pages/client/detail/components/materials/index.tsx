import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';

import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type Props = {
  moduleCode: number;
};
const Component: React.FC<Props> = (props) => {
  const { moduleCode } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息

  const [schemaValue, setSchemaValue] = useState<any>({
    mnemonic_name: '助记名称',
    company_type: '客户类型',
    stage: '客户阶段',
    star_rating: '3'
  });

  useEffect(() => {
    console.log('schema', schema);
  }, [schema]);
  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1201000 });
      const newSchema: API.Common.QueryTenantFieldsByBlockRow[] = [
        {
          blockCode: 1201000,
          blockName: '系统信息',
          id: 0,
          isEnable: 1,
          isSystem: 1,
          moduleCode: moduleCode,
          sort: 0,
          fieldsRespList: [
            {
              blockCode: 1201000,
              defaultValue: '',
              emptyText: '',
              fieldCode: 'mnemonic_name',
              fieldMax: 0,
              fieldMin: 0,
              fieldName: '助记名称',
              fieldType: 1,
              id: 3,
              isDetail: 1,
              isEditor: 1,
              isEnable: 1,
              isGrid: 1,
              isNotNull: 0,
              isSearch: 1,
              metaCode: '',
              moduleCode: 1200000,
              remark: '',
              ruleCode: '',
              sort: 0
            }
          ]
        }
      ];
      setSchema([...blockToSchema(res.data.records, 'listItem'), ...blockToSchema([...newSchema], 'listItem')]);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <View className={`${styles['page']}`}>
      <SchemaView schema={schema} schemaValue={schemaValue} />
    </View>
  );
};

export default Component;
