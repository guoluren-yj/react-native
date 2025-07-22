import type { RootState } from '@/store';
import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { formatToMinute } from '@/utils/date-util';
import useSearchTable from '@/utils/hooks/search-table';
import { blockToSchema } from '@/utils/schema';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';

import { queryTaskRecord } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';
import MissionCard from '@/pages/client/detail/components/mission-log/mission-card';

import styles from './index.module.scss';

type ComponentProps = { detailId: string };

const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { detailId } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);

  useEffect(() => {
    if (detailId != null) {
      recordReload();
    }
  }, [detailId]);

  useEffect(() => {
    getSchemaConfig();
  }, []);

  /** 加载任务记录列表 */
  const loadRecordList = async (params: any) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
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

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    // {
    //   // 对应区块的name
    //   blockCode: 1103000,
    //   // 需要新增的字段
    //   feild: [
    //     {
    //       name: 'searchUserIds1',
    //       title: '自定义字段',
    //       'x-decorator': 'FormItem',
    //       'x-component': 'Input'
    //     }
    //   ],
    //   // 需要被筛选掉的字段名
    //   filterFeild: ['task_status', 'task_content', 'follow_time'],
    //   // 如果配置没有返回，则填充需要隐藏的字段名
    //   fillFeild: []
    // }
  ];

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode: 1100000, isDetail: 1, blockCode: 1104000 });

      const blockToSchemaArr = blockToSchema(res.data.records, 'listItem') || [];

      // 处理需要展示的区块
      const newSchema = [
        ...blockToSchemaArr.map((item: any, index) => {
          // 筛选需要过滤的字段
          const obj = customSchemaFeild.find((feild: any) => feild.blockCode === item.name);
          if (obj) {
            return {
              ...item,
              properties: [
                ...(blockToSchemaArr[index].properties?.filter((feild: any) => {
                  return obj?.filterFeild ? !obj?.filterFeild?.includes(feild.name) : true;
                }) || []),
                // 新增区块里面的自定义字段
                ...obj?.feild
              ]
            };
          }
          return item;
        })
      ];

      setSchema(newSchema);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <CardTitle text={schemaItem.title} noPt />
            {recordData?.map((item) => {
              return (
                <View key={item.id} className='mb-10'>
                  <MissionCard
                    fillFeild={[]}
                    schemaValue={{
                      task_status: getTextByDict(fullDict['crm.taskStatus'], `${item.taskStatus}`),
                      task_content: item.taskContent,
                      follow_time: item.followTime ? formatToMinute(item.followTime) : '',
                      task_name: item.principalName
                    }}
                    onClick={() => {
                      Taro.navigateTo({
                        url: `/pages/common/mission-log-detail/index?moduleCode=1100000`
                      });
                    }}
                  />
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
