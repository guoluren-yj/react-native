import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

import { RootState } from '@/store';
import { blockToSchema, filterEmptyBlock } from '@/utils/schema';

import { queryTenantFieldsByBlock } from '@/services/common';
import { editTask, queryTaskDetail } from '@/services/home';

import SchemaFilter from '@/components/schema-filter';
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
  const pageRouter = useRouter<PageProps>();
  const { bizType, id } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [taskInfo, setTaskInfo] = useState<any>({ id, taskStatus: 0 });
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [schemaValue, setSchemaValue] = useState<any>({});
  const formRef = useRef<any>(null);

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: PageConfig[bizType].blockCode,
      // 需要新增的字段
      feild: [
        {
          name: 'companyName',
          title: '关联业务', // （不同点：此处的客户名称无需显示）产品说隐不隐藏都可以
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'followUpName',
          title: '跟进负责人',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'createName',
          title: '创建人',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        },
        {
          name: 'createTime',
          title: '创建时间',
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

  useEffect(() => {
    isEdit ? getEditSchemaConfig() : getSchemaConfig();
  }, [isEdit]);

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      Taro.showLoading({
        title: '加载中..'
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
      getDetail();
    } catch (error) {
      console.log(error);
    } finally {
      Taro.hideLoading();
    }
  };

  const getDetail = async () => {
    const taskRes = await queryTaskDetail(id, bizType);
    if (taskRes.result === 0) {
      setTaskInfo(taskRes.data?.extra);
      setSchemaValue({
        ...taskRes.data?.extra,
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
          setIsEdit(true);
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

  /** 加载页面配置 */
  const getEditSchemaConfig = async () => {
    setSchema([
      {
        blockName: '任务',
        isSystem: 1,
        name: 'followContent',
        title: '任务内容',
        'x-decorator': 'FormItem',
        'x-decorator-props': {},
        'x-component': 'Input.TextArea',
        'x-component-props': {
          maxLength: 500
        },
        'x-validator': [],
        'x-index': 0
      },
      {
        blockName: '任务',
        isSystem: 1,
        name: 'followTime',
        title: '跟进时间',
        'x-decorator': 'FormItem',
        'x-decorator-props': {},
        'x-component': 'DatePicker.Time',
        'x-component-props': {},
        'x-validator': [],
        'x-index': 0
      }
    ]);

    setTimeout(() => {
      formRef.current.setFieldsValue({
        followContent: taskInfo?.taskContent,
        followTime: taskInfo?.followTime
      });
    }, 500);
  };

  const handleSubmit = async (result: any) => {
    try {
      Taro.showLoading({
        title: '操作中..'
      });
      const res: any = await editTask({
        taskId: taskInfo.id,
        taskStatus: taskInfo.taskStatus,
        followContent: result.followContent,
        followTime: result.followTime
      });
      if (res.result === 0) {
        setTimeout(() => {
          Taro.showToast({
            title: '修改成功'
          });
        }, 500);
        getDetail();
        setIsEdit(false);
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  return !isEdit ? (
    <View className={`${styles['page']} page-container`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <View className='mb-10'>
              <SchemaView schema={schemaItem?.properties} schemaValue={schemaValue} />
            </View>
          </View>
        );
      })}

      {/* 操作栏 */}
      {taskInfo?.id && <ActionBar taskInfo={taskInfo} actionType={actionType} />}
    </View>
  ) : (
    <View className={`${styles['page']} line-top`}>
      <SchemaFilter schema={schema} onChange={handleSubmit} getRef={(ref) => (formRef.current = ref)} />
    </View>
  );
};

export default Component;
