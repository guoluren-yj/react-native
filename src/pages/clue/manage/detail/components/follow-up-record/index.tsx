import { Steps, WingBlank } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro, { useDidShow, useLoad } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import useSearchTable from '@/utils/hooks/search-table';
import { blockToSchema, flatSchema } from '@/utils/schema';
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

const Component = (props: ComponentProps) => {
  const { t } = useTranslation(['clue', 'common']);

  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const isFirstOver = useRef(false);

  useEffect(() => {
    if (detailId != null) {
      getSchemaConfig();
      recordReload();
    }
  }, [detailId]);

  useDidShow(() => {
    if (isFirstOver.current) {
      getSchemaConfig();
      recordReload();
    }
  });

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
    } catch (error) {}
  };

  /** 加载跟进记录列表 */
  const loadRecordList = async (params: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryFollowUpRecord({ bizId: detailId, bizType: 1, pageSize: 300 });
      const formatRecords = res?.data?.records?.map((item) => {
        const parseExtJson = item.extJson ? JSON.parse(item.extJson) : [];
        const extValue: any = {};
        const formatExtJson = parseExtJson?.forEach((sub: any) => {
          extValue[sub.fieldCode] = sub.value;
        });
        return { ...item, parseExtJsonValue: formatExtJson };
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
                    follow_type: item.followType,
                    follow_name: item.createName ?? '-',
                    follow_content: item.followContent ?? '-',
                    follow_time: item.followTime,
                    contactsName: item.name ?? '-',
                    recordUrl: item.recordUrl,
                    duration: item.duration,
                    attachments: item?.attachments ?? []
                  }}
                />
                <View className={`${styles['component__list-item']}`}>
                  <SchemaView schema={schema} schemaValue={item.parseExtJsonValue} />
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
