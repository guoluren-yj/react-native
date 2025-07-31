import { Text, View } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { blockToSchema, extJsonToObject, filterEmptyBlock, formatValueToSchema } from '@/utils/schema';
import { camelToSnake } from '@/utils/tools';

import { platformShareInfo } from '@/services/clue';
import { queryExtraMetaMapList, queryTenantFieldsByBlock } from '@/services/common';

import CardTitle from '@/components/card-title';
import SchemaView from '@/components/schema-view';

import styles from './index.module.scss';

type PageProps = {
  leadsId: string;
  tenantCustomerId: string;
  fromTenantId: string;
};

const Page = () => {
  const { fullDict } = useSelector((state: RootState) => {
    return {
      fullDict: state.dict.fullDict
    };
  });

  const pageRouter = useRouter<PageProps>();
  const { tenantCustomerId = '', fromTenantId = '', leadsId = '' } = pageRouter.params;

  const [schema, setSchema] = useState<API.Common.SchemaConfig[]>([]);
  const [baseInfo, setBaseInfo] = useState<API.Client.QueryDetailRow>({});
  /** 原租户字典 */
  const [originaDict, setOriginaDict] = useState<any>(null);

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

  useLoad(() => {
    getSchemaConfig();
  });

  useEffect(() => {
    if (leadsId && schema?.length && fullDict) {
      loadDetail(schema);
    }
  }, [schema, leadsId, fullDict]);

  useEffect(() => {
    if (fromTenantId) {
      getOriginalUserDict();
    }
  }, [fromTenantId]);

  /** 获取原租户字典 */
  const getOriginalUserDict = async () => {
    const res = await queryExtraMetaMapList({
      tenantId: fromTenantId
    });
    setOriginaDict(res?.data ?? {});
  };

  /** 加载页面配置 */
  const getSchemaConfig = async () => {
    try {
      const res = await queryTenantFieldsByBlock({
        tenantId: fromTenantId,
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
      setSchema(newSchema);
    } catch (error) {}
  };

  /** 加载详情 */
  const loadDetail = async (schemaConfig: API.Common.SchemaConfig[]) => {
    try {
      Taro.showLoading({ title: '加载中...', mask: true });
      const res = await platformShareInfo({
        customerId: tenantCustomerId,
        leadsId: leadsId
      });
      const result: any = res?.data ?? {};
      const newValue = formatValueToSchema(
        schemaConfig,
        {
          '1201000': { ...(result || {}), ...extJsonToObject(result?.extJson) },
          '1202000': {
            ...(result?.customerAdditionalResp || {}),
            ...extJsonToObject(result?.customerAdditionalResp?.extJson)
          },
          '1203000': {
            ...(result?.primaryContactsResp || {}),
            ...extJsonToObject(result?.primaryContactsResp?.extJson)
          }
        },
        fullDict
      );

      const values = {
        ...newValue,
        ...extJsonToObject(result?.extJson),
        sysIdentityConfigIds: result?.identityResps?.map((item: any) => {
          return {
            dataKey: Number(item?.identityId),
            dataValue: item?.name
          };
        }),
        '1202000,related_customer_id': [
          {
            dataKey: `${result?.customerAdditionalResp?.relatedCustomerId || ''}`,
            dataValue: result?.customerAdditionalResp?.relatedCustomerName
          }
        ],
        region: [
          {
            children: [
              {
                children: [
                  {
                    label: result?.customerAdditionalResp?.districtName,
                    value: result?.customerAdditionalResp?.districtId
                  }
                ],
                label: result?.customerAdditionalResp?.cityName,
                value: result?.customerAdditionalResp?.cityId
              }
            ],
            label: result?.customerAdditionalResp?.provinceName,
            value: result?.customerAdditionalResp?.provinceId
          }
        ]
      };
      setBaseInfo(values);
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
            <SchemaView schema={schemaItem?.properties} tenantFullDict={originaDict} schemaValue={baseInfo} />
          </View>
        );
      })}
    </View>
  );
};

export default Page;
