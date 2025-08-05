import { Modal } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { mergeTheme } from '@/theme';
import useWindowInfo from '@/utils/hooks/use-window-info';

import styles from './index.module.scss';

// 使用实例

// {showModal && (
//   <ModalPopup
//     headerText='变更当前状态为'
//     list={[
//       { dataKey: '1', dataValue: '初步意见' },
//       { dataKey: '2', dataValue: '初步意见' },
//       { dataKey: '3', dataValue: '初步意见' },
//       { dataKey: '4', dataValue: '初步意见' },
//       { dataKey: '5', dataValue: '初步意见' },
//       { dataKey: '6', dataValue: '初步意见' },
//       { dataKey: '7', dataValue: '初步意见' },
//       { dataKey: '8', dataValue: '初步意见' },
//       { dataKey: '9', dataValue: '初步意见' }
//     ]}
//     defaultSelectData={['1',  '3']}
//     onConfirm={(data) => {
//     }}
//     mode='multiple'
//     onCancel={() => setShowModal(false)}
//   />
// )}

type listType = {
  dataKey: string;
  dataValue: string;
  disabled?: boolean;
  [key: string]: any;
};

type Props = {
  // 取消事件
  onCancel: () => void;
  // 确认事件
  onConfirm: (data: listType[]) => void;
  // 数据源
  list: listType[];
  // 展示顶部左侧取消按钮  --默认展示底部
  isHeaderCancel?: boolean;
  // 单选还是多选  -- 默认单选
  mode?: 'single' | 'multiple';
  // 默认选中数据  -- dataKey[]
  defaultSelectData?: string[];
  // 顶部标题
  headerText?: string;
};

const ModalPopup = (props: Props) => {
  const { t } = useTranslation(['components', 'common']);
  const { safeBottom } = useWindowInfo();

  const {
    onCancel,
    onConfirm,
    list,
    isHeaderCancel,
    mode = 'single',
    defaultSelectData,
    headerText = t('common:schema.select.placeholder')
  } = props;

  const [selectData, setSelectData] = useState<listType[]>([]);

  useEffect(() => {
    // 隐藏tabbar
    Taro.hideTabBar({
      animation: true
    });

    return () => {
      Taro.showTabBar({
        animation: true
      });
    };
  }, []);

  useEffect(() => {
    // 默认选中
    if (Array.isArray(defaultSelectData) && mode === 'multiple') {
      const defaultSelectDataObj: any = defaultSelectData.map((dataKey: string) => {
        const obj = list.find((item: listType) => item.dataKey == dataKey);
        return {
          dataKey: obj?.dataKey,
          dataValue: obj?.dataValue,
          ...obj
        };
      });
      setSelectData(defaultSelectDataObj);
    } else if (Array.isArray(defaultSelectData) && mode === 'single') {
      const defaultSelectDataObj: any = defaultSelectData?.map((dataKey: string) => {
        const obj = list.find((item: listType) => item.dataKey == dataKey);
        return {
          dataKey: obj?.dataKey,
          dataValue: obj?.dataValue,
          ...obj
        };
      });
      setSelectData(defaultSelectDataObj);
    }
  }, [defaultSelectData, list, mode]);

  // 查找当前数据是否选中
  const getCheck = (data: listType) => {
    return selectData.find((item: listType) => item.dataKey === data.dataKey);
  };

  // 点击item
  const handleClickItem = (data: listType) => {
    // 单选
    if (mode === 'single') {
      setSelectData([data]);
      // 如果是单选直接返回数据
      onConfirm?.([data]);
      onCancel?.();
      return;
    }

    // 多选
    // 取原有数据比对，如果已经勾选了，则取消，反之勾选
    if (getCheck(data)) {
      setSelectData(selectData.filter((item) => item.dataKey !== data.dataKey));
    } else {
      setSelectData([...selectData, data]);
    }
  };

  return (
    <Modal
      modalType='portal'
      visible
      animationDuration={600}
      popup
      animationType='slide-up'
      style={{
        backgroundColor: 'transparent'
      }}
    >
      <View
        className={`${styles.page}`}
        onClick={() => {
          onCancel?.();
        }}
      >
        <View
          className={`${styles['page__content']}`}
          onClick={(e) => {
            e.stopPropagation?.();
          }}
        >
          {/* 顶部操作栏 */}
          <View className={`${styles['page__content__header']} flex flex-row justify-between items-center line-bottom`}>
            <View className={`${styles['page__content__header__cancel']} fs-28`} style={{ opacity: 0 }}>
              {t('common:button.cancel')}
            </View>
            <View className='text-content fs-32'>{headerText}</View>
            <View
              className={`${styles['page__content__header__confirm']} fs-28`}
              style={{ opacity: mode === 'multiple' ? 1 : 0, color: mergeTheme.brand_primary }}
              onClick={() => {
                if (mode !== 'multiple') {
                  return;
                }
                if (selectData.length === 0) {
                  Taro.showToast({
                    icon: 'error',
                    title: t('common:message.pleaseSelectAtLeastOneData'),
                    duration: 2000
                  });
                  return;
                }
                onConfirm(selectData);
              }}
            >
              {t('common:button.confirm')}
            </View>
          </View>

          {/* 内容选择区 */}
          <View
            className={`${styles['page__content__container']}`}
            style={{
              paddingBottom: safeBottom
            }}
          >
            <ScrollView className='page__content__container__scroll'>
              {list?.map((item: listType, idx: number) => {
                return (
                  <View
                    key={item.dataKey}
                    className={` ${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${styles['page__content__container__item']} flex flex-row justify-center items-center ${idx != list.length - 1 ? 'line-bottom' : ''}`}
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
                    <Text
                      className={`text-form-label ${item.disabled ? styles['page__content__container__item__disabled'] : ''}`}
                      style={{
                        color: getCheck(item) ? mergeTheme.brand_primary : mergeTheme.colorBlack
                      }}
                    >
                      {item.dataValue}
                    </Text>
                  </View>
                );
              })}
            </ScrollView>

            {!isHeaderCancel && (
              <View
                className={`${styles['page__content__container__item']} flex flex-col justify-center items-center`}
                onClick={() => {
                  onCancel();
                }}
              >
                <View className={`${styles['page__content__container__underline']}`}></View>
                <View
                  className={`${styles['page__content__header__cancel']} fs-28`}
                  style={{
                    color: mergeTheme.brand_primary
                  }}
                >
                  {t('common:button.cancel')}
                </View>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalPopup;
