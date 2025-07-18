import { Steps, WingBlank } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';
import FollowCard from '@/pages/client/components/follow-card';

const Step = Steps.Step;

type Props = {
  moduleCode: number;
};

const Component: React.FC<Props> = (props) => {
  const { moduleCode } = props;

  const [schema, setSchema] = useState<any[]>([]); // 页面配置信息

  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1208000 });
      const newSchema: API.Common.QueryTenantFieldsByBlockRow[] = [
        {
          blockCode: 1201000,
          blockName: '跟进记录',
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
              fieldCode: 'name1',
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
            },
            {
              blockCode: 1201000,
              defaultValue: '',
              emptyText: '',
              fieldCode: 'name2',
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
            },
            {
              blockCode: 1201000,
              defaultValue: '',
              emptyText: '',
              fieldCode: 'name3',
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
            },
            {
              blockCode: 1201000,
              defaultValue: '',
              emptyText: '',
              fieldCode: 'name4',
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
            },
            {
              blockCode: 1201000,
              defaultValue: '',
              emptyText: '',
              fieldCode: 'name5',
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
      setSchema([...blockToSchema([...newSchema], 'listItem')]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={{ marginRight: pxTransformNumber(20) }}>
      <CardTitle text='跟进记录' />
      <Steps size='small' current={0}>
        {[{ name: 'error' }, {}, {}, {}, {}].map((item: any, index: any) => (
          <Step
            key={index}
            size='small'
            title={
              <View style={{ width: '100%' }}>
                <SchemaView
                  schema={schema}
                  noBorder
                  noCardTitle
                  aggregationFeild={['name1', 'name2', 'name3', 'name4', 'name5']}
                  module='followUpRecord'
                />
              </View>
            }
            renderIcon={() => {
              return null;
            }}
          />
        ))}
      </Steps>
    </View>
  );
};

export default Component;
