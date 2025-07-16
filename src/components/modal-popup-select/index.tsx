import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';

import { pxTransformNumber } from '@/utils/tools';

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
//       console.log(data);
//     }}
//     mode='multiple'
//     onCancel={() => setShowModal(false)}
//   />
// )}

interface listType {
  dataKey: string;
  dataValue: string;
  disabled?: boolean;
  [key: string]: any;
}

interface Props {
  // 取消事件
  onCancel: () => void;
  // 确认事件
  onConfirm: (data: listType[]) => void;
  // 数据源
  list: listType[];
  // 展示顶部左侧取消按钮  --默认展示底部
  isHeaderCancel?: boolean;
  // 单选还是多选  -- 默认单选
  mode?: 'sigle' | 'multiple';
  // 默认选中数据  -- dataKey[]
  defaultSelectData?: string[] | string;
  // 顶部标题
  headerText?: string;
}

const ModalPopup = (props: Props) => {
  const { onCancel, onConfirm, list, isHeaderCancel, mode = 'sigle', defaultSelectData, headerText } = props;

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
        const obj = list.find((item: listType) => item.dataKey === dataKey);
        return {
          dataKey: obj?.dataKey,
          dataValue: obj?.dataValue,
          ...obj
        };
      });
      setSelectData(defaultSelectDataObj);
    } else if (typeof defaultSelectData === 'string' && mode === 'sigle') {
      const defaultSelectDataObj: any = [defaultSelectData].map((dataKey: string) => {
        const obj = list.find((item: listType) => item.dataKey === dataKey);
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
    if (mode === 'sigle') {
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
    <View className={`${styles.page}`}>
      <View className={`${styles['page__content']}`}>
        <View className={`${styles['page__content__header']} flex flex-row justify-between items-center line-bottom`}>
          <View
            className={`${styles['page__content__header__cancel']} fs-28`}
            style={{ opacity: isHeaderCancel ? 1 : 0 }}
            onClick={() => {
              onCancel();
            }}
          >
            取消
          </View>
          <View className='text-content fs-32'>{headerText || '标题'}</View>
          <View
            className={`${styles['page__content__header__confirm']} fs-28`}
            style={{ opacity: mode === 'multiple' ? 1 : 0 }}
            onClick={() => {
              if (selectData.length === 0) {
                Taro.showToast({
                  icon: 'error',
                  title: '请至少选择一条数据！',
                  duration: 2000
                });
                return;
              }
              onConfirm(selectData);
            }}
          >
            确认
          </View>
        </View>

        <View className={`${styles['page__content__container']}`}>
          <ScrollView className='page__content__container__scroll'>
            {list.map((item: listType, idx: number) => {
              return (
                <View
                  key={item.dataKey}
                  className={` ${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${styles['page__content__container__item']} flex flex-row justify-center items-center ${idx != list.length - 1 ? 'line-bottom' : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''}`}
                  onClick={() => {
                    if (item.disabled) {
                      return;
                    }
                    handleClickItem(item);
                  }}
                >
                  <Text
                    className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''} `}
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
              <View className={`${styles['page__content__header__cancel']} fs-28`}>取消</View>
            </View>
          )}
        </View>
      </View>

      {/* 灰色蒙层 */}
      <View
        className={`${styles['page__mask-wrap']}`}
        onClick={() => {
          onCancel();
        }}
      />
    </View>
  );
};

export default ModalPopup;
