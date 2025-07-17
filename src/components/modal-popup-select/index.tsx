import { ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { Animated, Button, Dimensions, SafeAreaView } from 'react-native';
import { Provider, shallowEqual, useDispatch, useSelector } from 'react-redux';

import { getData, listType, resetData, setData } from '@/utils/transform';

import { setShowModal } from '@/store/reducer/modal-popup';

import styles from './index.module.scss';

const { height } = Dimensions.get('window');

const ModalPopup = () => {
  const {
    list,
    isHeaderCancel,
    mode = 'single',
    defaultSelectData,
    headerText = '标题',
    onSuccess
  } = getData('selectPageData');
  const translateY = useRef(new Animated.Value(height)).current;

  const dispatch = useDispatch();
  const [selectData, setSelectData] = useState<listType[]>([]);

  const fadeIn = () => {
    // Will change fadeAnim value to 1 in 5 seconds
    Animated.timing(translateY, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true
    }).start();
  };

  useEffect(() => {
    console.log(getData('selectPageData'));
    // 隐藏tabbar
    Taro.hideTabBar({
      animation: true
    });
    fadeIn();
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
    } else if (typeof defaultSelectData === 'string' && mode === 'single') {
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

  const onConfirm = (data: any) => {
    setData('selectValue', data);
    onSuccess?.({
      selectPageData: getData('selectPageData'),
      selectList: data
    });
    resetData('selectPageData');
    dispatch(
      setShowModal({
        show: false
      })
    );
  };

  const onCancel = () => {
    dispatch(
      setShowModal({
        show: false
      })
    );
  };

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
    <View className={`${styles.page}`}>
      <SafeAreaView>
        <Animated.View
          style={[
            {
              // Bind opacity to animated value
              transform: [{ translateY }]
            }
          ]}
        >
          <View className={`${styles['page__content']}`}>
            <View
              className={`${styles['page__content__header']} flex flex-row justify-between items-center line-bottom`}
            >
              <View
                className={`${styles['page__content__header__cancel']} fs-28`}
                style={{ opacity: isHeaderCancel ? 1 : 0 }}
                onClick={() => {
                  onCancel();
                }}
              >
                取消
              </View>
              <View className='text-content fs-32'>{headerText}</View>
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
        </Animated.View>
      </SafeAreaView>
    </View>
  );
};

export default ModalPopup;
