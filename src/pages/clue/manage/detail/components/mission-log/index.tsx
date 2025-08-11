import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow, useLoad } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { formatToMinute } from '@/utils/date-util';
import useSearchTable from '@/utils/hooks/search-table';
import { blockToSchema } from '@/utils/schema';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import { queryTaskRecord } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CardTitle from '@/components/card-title';
import Empty from '@/components/empty';
import MissionCard from '@/pages/client/detail/components/mission-log/mission-card';

import styles from './index.module.scss';

type ComponentProps = { detailId: string };

const Component: React.FC<ComponentProps> = (props) => {
  const { t } = useTranslation(['clue', 'common']);

  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const isFirstOver = useRef(false);

  useEffect(() => {
    if (detailId != null) {
      recordReload();
    }
  }, [detailId]);

  useEffect(() => {
    getSchemaConfig();
  }, []);

  useDidShow(() => {
    if (isFirstOver.current) {
      getSchemaConfig();
      recordReload();
    }
  });

  /** 加载任务记录列表 */
  const loadRecordList = async (params: any) => {
    try {
      Taro.showLoading({ title: t('common:message.loading'), mask: true });
      const res = await queryTaskRecord({ bizId: detailId, bizType: 1, pageSize: 300 });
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
      Taro.hideLoading();
      if (!isFirstOver.current) {
        isFirstOver.current = true;
      }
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

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        moduleCode: 1100000,
        isDetail: 1,
        blockCode: 1104000,
        isEnableBlock: 1,
        isEnable: 1
      });

      const newSchema = blockToSchema(res.data.records, 'listItem') || [];

      setSchema(newSchema);
    } catch (error) {}
  };

  return (
    <View className={`${styles['component']}`}>
      {recordData?.length === 0 && !recordLoading && <Empty />}
      {!!recordData?.length &&
        schema.map?.((schemaItem: any) => {
          return (
            <View key={schemaItem.name}>
              <CardTitle text={schemaItem.title} noPt />
              {recordData?.map((item) => {
                return (
                  <View className='mb-10' key={item.id}>
                    <TouchableOpacityIcon
                      onPress={() => {
                        Taro.navigateTo({
                          url: `/pages/common/mission-log-detail/index?bizType=1&id=${item.id}`
                        });
                      }}
                    >
                      <MissionCard
                        schemaValue={{
                          task_status: item.taskStatus ?? '',
                          task_content: item.taskContent ?? '',
                          follow_time: item.followTime ? formatToMinute(item.followTime) : '',
                          create_name: item.followUpName ?? ''
                        }}
                      />
                    </TouchableOpacityIcon>
                  </View>
                );
              })}
            </View>
          );
        })}
    </View>
  );
};

export default Component;
