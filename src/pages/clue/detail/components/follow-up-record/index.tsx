import { Steps, WingBlank } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import useSearchTable from '@/utils/hooks/search-table';
import { blockToSchema, flatSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryFollowUpRecord } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import FollowCard from './components/follow-card';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

const Step = Steps.Step;

type ComponentProps = {
  detailId?: string;
};

const Component = (props: ComponentProps) => {
  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useEffect(() => {
    getSchemaConfig();
  }, []);

  useEffect(() => {
    if (detailId != null) {
      recordReload();
    }
  }, [detailId]);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: 1103000,
        isDetail: 1,
        isEnableBlock: 1,
        isEnable: 1
      });
      const filterFeild = [
        '1103000,follow_type',
        '1103000,follow_up',
        '1103000,follow_time',
        '1103000,follow_content',
        '1103000,contacts_id'
      ];
      const newSchema = flatSchema(blockToSchema(res.data.records, 'listItem')).filter(
        (item) => !filterFeild.includes(item.name as string)
      );
      setSchema(newSchema);
    } catch (error) {
      console.log(error);
    }
  };

  /** 加载跟进记录列表 */
  const loadRecordList = async (params: any) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await queryFollowUpRecord({ bizId: detailId, bizType: 1 });
      return {
        total: res?.data?.totalCount ?? 0,
        totalPages: res?.data?.totalPages ?? 0,
        list: params.pageIndex === 1 ? [...res?.data?.records] : [...recordData, ...res?.data?.records]
      };
    } catch (error) {
      console.info(error);
      return Promise.reject();
    } finally {
      Taro.hideLoading();
    }
  };

  /** 表格 */
  const {
    loading: recordLoading,
    tableData: recordData,
    pagination: recordPagination,
    onFilterChange: recordFilterChange,
    onReload: recordReload,
    onPageChange: recordPageChange,
    onShowSizeChange: recordShowSizeChange
  } = useSearchTable({
    service: loadRecordList
  });

  return (
    <View className={`${styles['component']}`}>
      <Steps size='small' current={0}>
        {recordData.map((item: any, index: any) => (
          <Step
            key={index}
            size='small'
            title={
              <View className='flex flex-col' style={{ width: pxTransformNumber(640) }}>
                <FollowCard
                  fillFeild={[]}
                  schemaValue={{
                    follow_type: '到访',
                    follow_name: '赵小刚',
                    follow_content: '客户对产品意向很高，但是希望价格能有优惠，有折扣或优惠套餐等',
                    follow_time: '2023.12.12 12:12:12',
                    contacts_id: '杨景'
                  }}
                />
                <View className={`${styles['component__list-item']}`}>
                  <SchemaView
                    schema={schema}
                    schemaValue={{
                      searchUserIds: '123',
                      groupCodes: '456'
                    }}
                  />
                </View>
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
