import { Steps, WingBlank } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro, { useDidShow, useLoad } from '@tarojs/taro';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import useSearchTable from '@/utils/hooks/search-table';
import { blockToSchema, flatSchema, formatValueToSchema, mergeSchema } from '@/utils/schema';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import { queryFollowUpRecord } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import Empty from '@/components/empty';
import SchemaView from '@/components/schema-view';
import FollowCard from '@/pages/client/detail/components/followUpRecord/components/follow-card';

import styles from './index.module.scss';

const Step = Steps.Step;

type ComponentProps = {
  detailId?: string;
};

/** 编辑区块 */
const EDIT_BLOCK = '1103000';

const Component = (props: ComponentProps) => {
  const { t } = useTranslation(['clue', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const isFirstOver = useRef(false);

  const mergeSchemaConfig: any = [];

  useEffect(() => {
    if (detailId != null) {
      getSchemaConfig();
    }
  }, [detailId]);

  useDidShow(() => {
    if (isFirstOver.current) {
      getSchemaConfig();
    }
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        blockCode: EDIT_BLOCK,
        isDetail: 1,
        isEnableBlock: 1,
        isEnable: 1
      });

      const newSchema: API.Common.SchemaConfig[] =
        mergeSchema(blockToSchema(res.data.records, 'listItem'), mergeSchemaConfig) ?? [];

      setSchema(newSchema);
      recordReload();
    } catch (error) {
      console.info(error);
    }
  };

  /** 加载跟进记录列表 */
  const loadRecordList = async (params: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryFollowUpRecord({ bizId: detailId, bizType: 1, pageSize: 300 });
      const formatRecords = res?.data?.records?.map((item) => {
        const values: any = {};
        values[EDIT_BLOCK] = item ?? {};
        const newValue = formatValueToSchema(schema, values, fullDict);
        return newValue;
      });

      return {
        total: res?.data?.totalCount ?? 0,
        totalPages: res?.data?.totalPages ?? 0,
        list: params.pageIndex === 1 ? [...formatRecords] : [...recordData, ...formatRecords]
      };
    } catch (error) {
      console.info(error);
      return Promise.reject();
    } finally {
      if (!isFirstOver.current) {
        isFirstOver.current = true;
      }
      Taro.hideLoading();
    }
  };

  const schemaViewFeild = useMemo(() => {
    return schema?.[0]?.properties?.filter((item) => !item.isSystem) ?? [];
  }, [schema]);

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
    service: loadRecordList,
    disabledFirst: true
  });

  return (
    <View className={`${styles['component']}`}>
      {recordData?.length === 0 && !recordLoading && <Empty />}
      <Steps size='small' current={0}>
        {recordData.map((item: any, index: any) => (
          <Step
            key={index}
            size='small'
            title={
              <View className='flex flex-col' style={{ width: pxTransformNumber(640) }}>
                <FollowCard
                  schemaValue={{
                    follow_type: item[`${EDIT_BLOCK},follow_type`],
                    follow_name: item[`${EDIT_BLOCK},create_name`] ?? '-',
                    follow_content: item[`${EDIT_BLOCK},follow_content`] ?? '-',
                    follow_time: item[`${EDIT_BLOCK},follow_time`],
                    contactsName: item[`${EDIT_BLOCK},name`] ?? '-',
                    recordUrl: item[`${EDIT_BLOCK},record_url`] || '',
                    duration: item[`${EDIT_BLOCK},duration`],
                    attachments: item[`${EDIT_BLOCK},attachments`] ?? []
                  }}
                />
                <View className={`${styles['component__list-item']}`}>
                  <SchemaView schema={schemaViewFeild} schemaValue={item} />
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
