import { WingBlank } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';

import { blockToSchema, filterEmptyBlock, getFieldSchemaMap } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { platformShareInfo } from '@/services/clue';
import { queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type PageProps = {
  tenantCustomerId: string;
};

const Page = () => {
  const pageRouter = useRouter<PageProps>();
  const { tenantCustomerId = '' } = pageRouter.params;
  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [baseInfo, setBaseInfo] = useState<API.Client.QueryDetailRow>({});

  useEffect(() => {
    getSchemaConfig();
    loadDetail();
  }, []);

  // 需要新增的某个区块的字段
  const customSchemaFeild: any = [
    {
      // 对应区块的name
      blockCode: 1201000,
      // 需要新增的字段
      feild: [
        {
          name: '1201000,identity_name',
          title: '客户身份',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        }
      ]
    },
    {
      // 对应区块的name
      blockCode: 1202000,
      // 需要新增的字段
      feild: [
        {
          name: '1202000,customer_additional',
          title: '所在地区',
          'x-decorator': 'FormItem',
          'x-component': 'Input'
        }
      ]
    }
  ];

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        tenantId: tenantCustomerId,
        moduleCode: 1200000,
        isDetail: 1,
        isEnableBlock: 1,
        isEnable: 1,
        blockCode: '1201000,1202000,1203000'
      });

      const blockToSchemaArr = filterEmptyBlock(blockToSchema(res.data.records, 'listItem'));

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
      console.log('newSchema', JSON.stringify(newSchema));
      setSchema(newSchema);
    } catch (error) {
      console.log(error);
    }
  };

  /** 加载详情 */
  const loadDetail = async () => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await platformShareInfo(tenantCustomerId);
      const result: any = res?.data ?? {};
      const formatBaseInfo: any = {};
      Object.keys(result.extra).forEach((key) => {
        formatBaseInfo[`1201000,${camelToSnake(key)}`] = result.extra[key];
      });
      Object.keys(result.extra.customerAdditionalResp).forEach((key) => {
        formatBaseInfo[`1202000,${camelToSnake(key)}`] = result.extra.customerAdditionalResp[key];
      });
      Object.keys(result.extra.primaryContactsResp).forEach((key) => {
        formatBaseInfo[`1203000,${camelToSnake(key)}`] = result.extra.primaryContactsResp[key];
      });

      // 客户身份
      formatBaseInfo[`1201000,identity_name`] = result.extra.principalResp.principalIdValue;
      // 所在地区
      const { provinceName, cityName, districtName, relatedCustomerName } = result.extra.customerAdditionalResp;
      formatBaseInfo[`1202000,customer_additional`] = `${provinceName}${cityName}${districtName || ''}`;
      // 关联客户
      formatBaseInfo[`1202000,related_customer_id`] = `${relatedCustomerName}`;

      setBaseInfo(formatBaseInfo);
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  return (
    <View className={`${styles['page']}`}>
      {schema.map?.((schemaItem: any, idx: number) => {
        return (
          <View key={idx}>
            <CardTitle text={schemaItem.title} noPt />
            <SchemaView schema={schemaItem?.properties} schemaValue={{ ...baseInfo }} />
          </View>
        );
      })}
    </View>
  );
};

export default Page;
