import { Steps, WingBlank } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro, { useDidShow, useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema } from '@/utils/schema';
import { pxTransformNumber } from '@/utils/tools';

import { queryTenantCustomerContactFollowsPage, queryTenantCustomerFollowsPage } from '@/services/client';
import { queryTenantFieldsByBlock } from '@/services/common';

import FollowCard from './components/follow-card';
import CardTitle from '@/components/card-title';
import Empty from '@/components/empty';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

const Step = Steps.Step;

type Props = {
  moduleCode: number;
  detailId: number | undefined;
  isContact?: boolean;
};

export default (props: Props) => {
  const { moduleCode, detailId, isContact } = props;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]); // 页面配置信息
  const [list, setList] = useState<API.Client.QueryDetailRow[]>([]);

  const [customSchemaFeild, setCustomSchemaFeild] = useState<any[]>([
    {
      // 对应区块的name
      blockCode: 1208000,
      // 需要新增的字段
      feild: [
        // {
        //   name: 'searchUserIds1',
        //   title: '自定义字段',
        //   'x-decorator': 'FormItem',
        //   'x-component': 'Input'
        // }
      ],
      // 需要被筛选掉的字段名
      filterFeild: ['1208000,follow_type', '1208000,follow_time', '1208000,follow_content', '1208000,contacts_id'],
      // 如果配置没有返回，则填充需要隐藏的字段名
      fillFeild: []
    }
  ]);

  useEffect(() => {
    getSchemaConfig();
    loadDetail();
  }, []);

  useDidShow(() => {
    loadDetail();
  });

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({ moduleCode, isDetail: 1, blockCode: 1208000 });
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
                  console.log('feild', feild);
                  const flag = obj.filterFeild?.includes(feild.name);
                  if (flag) {
                    // 筛选没有返回的字段
                    setCustomSchemaFeild((pre) => {
                      return pre.map((customFeild: any) => {
                        console.log('customFeild', customFeild);
                        if (customFeild.blockCode === feild.name) {
                          // 把过滤掉的字段放到fillFeild
                          customFeild.fillFeild?.push(feild.name);
                        }
                        return customFeild;
                      });
                    });
                    return false;
                  }
                  return true;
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

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      console.log('detailId====>', detailId);
      const res = !isContact
        ? await queryTenantCustomerFollowsPage({
            id: detailId,
            pageIndex: 1,
            pageSize: 99999,
            followType: '',
            contactsName: ''
          })
        : await queryTenantCustomerContactFollowsPage({
            id: detailId,
            pageIndex: 1,
            pageSize: 99999,
            followType: '',
            contactsName: ''
          });
      setList(res?.data?.records ?? null);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  return (
    <View style={{ marginRight: pxTransformNumber(20) }} className={`${styles['component']}`}>
      <CardTitle text='跟进记录' />
      <Steps size='small' current={list.length}>
        {[...list]?.map((item: any, index: any) => (
          <Step
            key={index}
            size='small'
            title={
              <View className='flex flex-col' style={{ width: pxTransformNumber(640) }}>
                <FollowCard
                  fillFeild={customSchemaFeild[0].fillFeild}
                  schemaValue={{
                    follow_type: item.followType,
                    follow_name: item.contactsName,
                    follow_content: item.followContent,
                    follow_time: item.createTime,
                    contacts_id: item.createName
                  }}
                />
                {/* <View className={`${styles['component__list-item']}`}>
                  {schema.map?.((schemaItem: any, idx: number) => {
                    return (
                      <View key={idx}>
                        <SchemaView
                          schema={schemaItem?.properties}
                          schemaValue={{
                            searchUserIds: '123',
                            groupCodes: '456'
                          }}
                        />
                      </View>
                    );
                  })}
                </View> */}
              </View>
            }
            renderIcon={() => {
              return null;
            }}
          />
        ))}
      </Steps>
      {list.length === 0 ? (
        <View className='flex flex-col items-center justify-center'>
          <Empty />
        </View>
      ) : null}
    </View>
  );
};
