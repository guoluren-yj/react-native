import { Icon, Input } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidHide, useLoad } from '@tarojs/taro';
import { useDebounceFn } from 'ahooks';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native';
import { useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { iconSize } from '@/utils/const';
import useWindowInfo from '@/utils/hooks/use-window-info';
import { post } from '@/utils/http';
import { getTextByDict, pxTransformNumber } from '@/utils/tools';
import { SelectPageDataType, getData, resetData, setData } from '@/utils/transform';

import Empty from '@/components/empty';
import FooterBtn from '@/components/footer-btn';

import styles from './index.module.scss';

type listType = {
  dataKey: string;
  dataValue: string;
  disabled?: boolean;
  [key: string]: any;
};

const Page: React.FC = () => {
  const { t } = useTranslation(['commonPage', 'common']);
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { statusBarHeight } = useWindowInfo();
  const [value, setValue] = useState<string>('');
  const [selectPageData, setSelectPageData] = useState<SelectPageDataType | null>(null);
  const [selectData, setSelectData] = useState<listType[]>([]);
  const [list, setList] = useState<any[]>([]);
  const pageIndexRef = useRef<number>(1);

  const [border, setBorder] = useState<{ borderWidth: number; borderColor: string; color?: string }>({
    borderWidth: pxTransformNumber(2),
    borderColor: mergeTheme?.border_color_thin,
    color: mergeTheme?.color_text_placeholder
  });
  const [refreshing, setRefreshing] = useState(false);

  const { run } = useDebounceFn(
    (val) => {
      getList(val, true);
    },
    {
      wait: 1500
    }
  );

  useLoad(() => {
    // 页面数据
    setSelectPageData(getData('selectPageData'));

    // 默认勾选
    setSelectData(getData('selectPageData')?.defaultValue || []);

    // 清空
    resetData('selectPageData');
  });

  useDidHide(() => {
    Taro?.hideLoading();
  });

  useEffect(() => {
    // 接口数据
    pageIndexRef.current = 1;
    selectPageData && getList('', true);
  }, [selectPageData]);

  function renameKeys(data: any[]) {
    return data.map((item) => {
      // 创建新对象，复制现有属性并重命名

      const newItem = {
        dataKey: item[selectPageData?.dataKey] || item.userId || item.id,
        dataValue: item[selectPageData?.dataValue] || item.realName || item.companyName || item.name || item.userName,
        ...item
      };
      return newItem;
    });
  }

  const onRefresh = async () => {
    setRefreshing(true);
    pageIndexRef.current = 1;
    getList(value, true);
  };

  const getList = async (keyWord?: string, isRefresh?: boolean) => {
    try {
      Taro.showLoading({
        title: t('common:message.loading'),
        mask: true
      });
      const params = {
        ...selectPageData?.params,
        queryKey: keyWord,
        pageIndex: pageIndexRef.current,
        pageSize: 25
      };
      if (selectPageData?.searchKey) {
        params[selectPageData.searchKey] = keyWord;
      }
      const res = await post<API.Common.QueryTenantFieldsByBlockRes>(selectPageData?.url, params, {
        customHost: selectPageData?.customHost ?? '',
        customService: selectPageData?.customService ?? ''
      });
      if ((!isRefresh && !res.data?.records?.length) || !res.data?.records) {
        Taro.showToast({
          title: t('common:pagination.more'),
          icon: 'none',
          duration: 1500
        });
        return;
      }
      setList(renameKeys(isRefresh ? res?.data?.records || [] : [...list, ...res?.data?.records]));
      Taro.hideLoading();
      setRefreshing(false);
    } catch (error) {}
  };

  // 点击item
  const handleClickItem = (data: listType) => {
    // 单选
    if (selectPageData?.mode === 'single') {
      setSelectData([data]);
      // 如果是单选直接返回数据
      return;
    }

    // 多选
    // 取原有数据比对，如果已经勾选了，则取消，反之勾选
    if (getCheck(data)) {
      setSelectData(selectData.filter((item) => item.dataKey != data.dataKey));
    } else {
      setSelectData([...selectData, data]);
    }
  };

  // 查找当前数据是否选中
  const getCheck = (data: listType) => {
    return selectData.find((item: listType) => item.dataKey == data.dataKey);
  };

  const goBack = () => {
    // 回到上一级
    Taro.navigateBack();
  };

  const onEndReached = async () => {
    // 如果当前数据不超过25条，证明没有更多数据
    if (list.length < 25) {
      return;
    }
    pageIndexRef.current += 1;
    getList(value, false);
  };

  const cardRender = (item: any) => {
    const phone = item.workMobile || item.phone || item.mobile;
    const realName = item.realName;
    return (
      <View
        key={item.dataKey}
        className={` ${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${styles['page__content__container__item']} flex flex-col justify-between items-center line-bottom`}
        style={{
          backgroundColor: getCheck(item) ? `${mergeTheme.brand_primary}22` : 'transparent'
        }}
        onClick={() => {
          if (item.disabled) {
            return;
          }
          handleClickItem(item);
        }}
      >
        <View className='flex flex-row justify-between items-center' style={{ width: '100%' }}>
          <View className='flex flex-row'>
            <Text
              className={`text-title ${item.disabled ? styles['page__content__container__item__disabled'] : ''}`}
              style={{
                color: getCheck(item) ? mergeTheme.brand_primary : mergeTheme.colorGray12
              }}
            >
              {item.dataValue}
            </Text>
            {item.isPrimary == 1 && (
              <View className={`ml-10 border-outline ${styles['page__tag']} text-green`}>
                {t('selectPersonnel.primaryContact')}
              </View>
            )}
          </View>
          {getCheck(item) && <Icon name='check' size={iconSize} color={mergeTheme.brand_primary} />}
        </View>

        <View className='flex flex-row justify-between items-center mt-10' style={{ width: '100%' }}>
          {selectPageData?.hidePhone !== true && !!phone && (
            <View className='flex flex-row items-center'>
              <Text
                className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''}`}
                style={{
                  color: getCheck(item) ? mergeTheme.brand_primary : mergeTheme.colorGray10
                }}
              >
                {t('selectPersonnel.mobilePhone')}：
              </Text>
              <Text
                className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''}`}
                style={{
                  color: getCheck(item) ? mergeTheme.brand_primary : mergeTheme.colorGray10
                }}
              >
                {phone}
              </Text>
            </View>
          )}

          {selectPageData?.hideRole !== true && (realName || item.roleType || '') && (
            <View className='flex flex-row items-center'>
              <Text
                className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''}`}
                style={{
                  color: getCheck(item) ? mergeTheme.brand_primary : mergeTheme.colorBlack
                }}
              >
                {t('selectPersonnel.role')}：
              </Text>
              <Text
                className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''}`}
                style={{
                  color: getCheck(item) ? mergeTheme.brand_primary : mergeTheme.colorBlack
                }}
              >
                {realName ? realName : getTextByDict(fullDict['crm.roleType'], `${item.roleType}`) || '-'}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View
      className={`${styles['page']} flex`}
      style={{ paddingTop: statusBarHeight, paddingBottom: pxTransformNumber(350) }}
    >
      <View className={`${styles['page__header']} line-bottom`}>
        <View
          onClick={() => {
            goBack();
          }}
        >
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
        <View className={`${styles['page__header-title']} text-center`}>{selectPageData?.title}</View>
        <View style={{ opacity: 0 }}>
          <Icon name='left' color={mergeTheme.color_icon_base} size={iconSize} />
        </View>
      </View>

      <View className={`${styles['page__header']} flex flex-row justify-between  line-bottom`}>
        {/* 输入框 */}
        <Input
          value={value}
          styles={{
            prefix: { paddingLeft: 5 },
            clearIcon: {
              marginRight: 10
            }
          }}
          placeholder={t('selectPersonnel.placeholder')}
          prefix={
            <Icon name='search' color={border.color ? border.color : mergeTheme.color_icon_base} size={iconSize} />
          }
          suffix={
            value ? (
              <View
                style={{ backgroundColor: '#999999', borderRadius: 50, padding: 2, marginRight: 8 }}
                onClick={() => {
                  setValue('');
                  setBorder({
                    borderWidth: pxTransformNumber(2),
                    borderColor: mergeTheme.border_color_thin,
                    color: mergeTheme.color_text_placeholder
                  });
                  pageIndexRef.current = 1;
                  getList('', true);
                }}
              >
                <Icon name='close' color='#fff' size={pxTransformNumber(28)} />
              </View>
            ) : null
          }
          selectionColor={border?.color}
          style={{
            backgroundColor: value ? '#fff' : '#fff',
            borderRadius: pxTransformNumber(50),
            ...border
          }}
          inputStyle={{
            color: border.color
          }}
          // onSubmitEditing={() => {
          //   pageIndexRef.current = 1;
          //   getList(value, true);
          // }}
          onChangeText={(val) => {
            setValue(val);
            setBorder({
              borderWidth: pxTransformNumber(2),
              borderColor: mergeTheme.brand_primary,
              color: mergeTheme.brand_primary
            });
            run(val);
          }}
          onFocus={() => {
            setBorder({
              borderWidth: pxTransformNumber(2),
              borderColor: mergeTheme.brand_primary,
              color: mergeTheme.brand_primary
            });
          }}
          onBlur={() => {
            if (!value) {
              setBorder({
                borderWidth: pxTransformNumber(2),
                borderColor: mergeTheme.border_color_thin,
                color: mergeTheme.border_color_thin
              });
            }
          }}
        />
      </View>

      {/* 内容区 */}
      <View className={`${styles['page__content__container']}`}>
        <FlatList
          data={list}
          keyExtractor={(item) => item.id || item.userId}
          renderItem={({ item }) => cardRender(item)}
          refreshing={refreshing}
          onEndReached={onEndReached}
          onRefresh={onRefresh}
          ListEmptyComponent={() => {
            return (
              <View className='flex items-center'>
                <Empty />
              </View>
            );
          }}
        />
      </View>

      <FooterBtn
        onConfirm={() => {
          if (selectData.length === 0) {
            Taro.showToast({
              title: t('selectPersonnel.pleaseSelectAtLeastOneData'),
              icon: 'none',
              duration: 1500
            });
            return;
          }
          setData('selectValue', {
            selectPageData: selectPageData,
            selectList: selectData
          });
          goBack();
        }}
        onCancel={() => {
          goBack();
        }}
      />
    </View>
  );
};

export default Page;
