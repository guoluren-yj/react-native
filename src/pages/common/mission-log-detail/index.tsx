import { View } from '@tarojs/components';
import Taro, { useDidShow, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, extJsonToObject, formatValueToSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryTenantFieldsByBlock } from '@/services/common';
import { queryTaskDetail } from '@/services/home';

import SchemaView from '@/components/schema-view';

import ActionBar from './actionBar';

import styles from './index.module.scss';

const PageConfig: any = {
  '1': {
    moduleCode: 1100000,
    blockCode: 1104000
  },
  '2': {
    moduleCode: 1200000,
    blockCode: 1209000
  }
};

type PageProps = {
  id: string; // 任务id
  bizType: string; // 1：线索；2：客户；
};

const Component = () => {
  const { t } = useTranslation(['commonPage', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const pageRouter = useRouter<PageProps>();
  const { bizType, id } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [taskInfo, setTaskInfo] = useState<any>({ id, taskStatus: 0 });
  const [schemaValue, setSchemaValue] = useState<any>({});

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: PageConfig[bizType].blockCode,
      // 需要新增的字段
      feild: [
        {
          name: 'companyName',
          title: t('missionLogDetail.associatedBusiness'), // （不同点：此处的客户名称无需显示）产品说隐不隐藏都可以
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'followUpName',
          title: t('missionLogDetail.followUpLeader'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'createName',
          title: t('missionLogDetail.creator'),
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'createTime',
          title: t('missionLogDetail.createTime'),
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker.Time'
        }
      ],
      // 需要被筛选掉的字段名
      filterFeild: [],
      // 如果配置没有返回，则填充需要隐藏的字段名
      fillFeild: []
    }
  ];

  useDidShow(() => {
    getSchemaConfig();
    getDetail();
  });

  useEffect(() => {
    getDetail();
  }, [schema]);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    Taro.setNavigationBarTitle({ title: t('missionLogDetail.taskDetail') });
    try {
      Taro.showLoading({
        title: t('common:message.loading')
      });
      const res = await queryTenantFieldsByBlock({
        moduleCode: Number(PageConfig[bizType].moduleCode),
        isDetail: 1,
        blockCode: PageConfig[bizType].blockCode
      });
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
    } finally {
      Taro.hideLoading();
    }
  };

  const getDetail = async () => {
    const taskRes = await queryTaskDetail(id, bizType);
    if (taskRes.result === 0) {
      setTaskInfo(taskRes.data?.extra);

      const values = taskRes.data?.extra?.extJson
        ? formatValueToSchema(
            schema,
            {
              [PageConfig[bizType].blockCode]: { ...extJsonToObject(taskRes.data?.extra?.extJson) }
            },
            fullDict
          )
        : {};
      setSchemaValue({
        ...taskRes.data?.extra,
        ...values,
        createTime: taskRes.data?.extra?.createTime,
        [`${PageConfig[bizType].blockCode},follow_time`]: taskRes.data?.extra?.followTime,
        [`${PageConfig[bizType].blockCode},task_status`]: taskRes.data?.extra?.taskStatus,
        [`${PageConfig[bizType].blockCode},task_content`]: taskRes.data?.extra?.taskContent
      });
    }
  };

  const actionType = (type: number) => {
    switch (type) {
      case 1:
        {
          if (bizType === '1') {
            Taro.navigateTo({ url: `/pages/clue/task/index?detailId=${id}` });
          } else {
            Taro.navigateTo({ url: `/pages/client/add-task/index?detailId=${id}` });
          }
        }
        break;
      case 2:
        {
          getDetail();
        }
        break;

      default:
        break;
    }
  };

  return (
    <View className={`${styles['page']} page-container`}>
      <ScrollView style={{ height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(1200) }}>
        <View style={{ marginTop: pxTransformNumber(20), paddingBottom: pxTransformNumber(150) }}>
          {schema.map?.((schemaItem: any, idx: number) => {
            return (
              <View key={idx}>
                <View className='mb-10'>
                  <SchemaView schema={schemaItem?.properties} schemaValue={schemaValue} />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
      {/* 操作栏 */}
      {taskInfo?.id && <ActionBar taskInfo={taskInfo} actionType={actionType} />}
    </View>
  );
};

export default Component;
