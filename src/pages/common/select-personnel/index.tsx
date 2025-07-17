import { mergeTheme } from '@/theme';
import { Button, Icon, Input } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useLoad } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, ScrollView } from 'react-native';

import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';
import { SelectPageDataType, getData, resetData, setData } from '@/utils/transform';

import FooterBtn from '@/components/footer-btn';

import styles from './index.module.scss';

type listType = {
  dataKey: string;
  dataValue: string;
  disabled?: boolean;
  [key: string]: any;
};

const Page: React.FC = () => {
  const [value, setValue] = useState<string>('');
  const [selectPageData, setSelectPageData] = useState<SelectPageDataType | null>(null);
  const [selectData, setSelectData] = useState<listType[]>([]);
  const [list, setList] = useState<listType[]>([]);

  const [border, setBorder] = useState<{ borderWidth: number; borderColor: string; color?: string }>({
    borderWidth: 1,
    borderColor: '#e8e8e8'
  });
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = () => {
    // 模拟网络请求
    return new Promise((resolve) => {
      setTimeout(() => {}, 1500);
    });
  };

  const onRefresh = async () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };
  useLoad(() => {
    // 页面数据
    setSelectPageData(getData('selectPageData'));

    // 默认勾选
    console.log(getData('selectPageData')?.defaultValue);
    setSelectData(getData('selectPageData')?.defaultValue || []);

    // 清空
    resetData('selectPageData');
  });

  useEffect(() => {
    // 接口数据
    const objList = [
      {
        dataKey: '1',
        dataValue: '测试',
        phone: '15907224947',
        role: '角色',
        a: 'xxxx'
      },
      {
        dataKey: '2',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试',
        disabled: true
      },
      {
        dataKey: '3',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '4',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '5',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '6',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '7',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '8',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '9',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '10',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '11',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '12',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '13',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '14',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '15',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '16',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '17',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '18',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '19',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '20',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '21',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '22',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试'
      },
      {
        dataKey: '23',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试333'
      },
      {
        dataKey: '24',
        phone: '15907224947',
        role: '角色',
        dataValue: '测试123'
      }
    ];
    // 转为dataKey
    const paramsData: any = objList.map((item: any) => {
      return {
        dataKey: item[selectPageData?.dataKey || 'dataKey'],
        dataValue: item[selectPageData?.dataValue || 'dataValue'],
        ...item
      };
    });
    setList(paramsData);
  }, [selectPageData]);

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
      setSelectData(selectData.filter((item) => item.dataKey !== data.dataKey));
    } else {
      setSelectData([...selectData, data]);
    }
  };

  // 查找当前数据是否选中
  const getCheck = (data: listType) => {
    return selectData.find((item: listType) => item.dataKey === data.dataKey);
  };

  const goBack = () => {
    // 回到上一级
    Taro.navigateBack({
      delta: 1
    });
  };

  const handleScroll = (e: any) => {
    const { layoutMeasurement, contentOffset, contentSize } = e?.nativeEvent;

    // 判断是否滚动到底部（允许 10px 的误差）
    const isBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 10;

    if (isBottom) {
      console.log('已滚动到底部');
      // 触发加载更多逻辑
    }
  };

  return (
    <View className={`${styles['page']} flex`}>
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
          placeholder='搜索词'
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
                    borderWidth: 1,
                    borderColor: '#e8e8e8',
                    color: '#999999'
                  });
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
          onSubmitEditing={() => {
            Taro.showLoading({
              title: '加载中',
              mask: true
            });

            setTimeout(() => {
              Taro.hideLoading();
            }, 3000);
          }}
          onChangeText={(val) => {
            setValue(val);
          }}
          onFocus={() => {
            setBorder({
              borderWidth: 1,
              borderColor: '#2660FF',
              color: '#1679FF'
            });
          }}
          onBlur={() => {
            if (!value) {
              setBorder({
                borderWidth: 1,
                borderColor: '#e8e8e8',
                color: '#ccc'
              });
            }
          }}
        />
      </View>

      {/* 内容区 */}

      <View className={`${styles['page__content__container']}`}>
        <ScrollView
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          style={{
            height: Taro.getSystemInfoSync().windowHeight - pxTransformNumber(330)
          }}
          onScroll={handleScroll}
          scrollEventThrottle={5}
        >
          {list.map((item: listType, idx: number) => {
            return (
              <View
                key={item.dataKey}
                style={{}}
                className={` ${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${styles['page__content__container__item']} flex flex-col justify-between items-center ${idx != list.length - 1 ? 'line-bottom' : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''}`}
                onClick={() => {
                  if (item.disabled) {
                    return;
                  }
                  handleClickItem(item);
                }}
              >
                <View className='flex flex-row justify-between items-center mb-10' style={{ width: '100%' }}>
                  <View className='flex flex-row'>
                    <Text
                      className={`text-title ${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''} `}
                    >
                      {item.dataValue}
                    </Text>
                    {idx === 0 && (
                      <View className={`ml-10 border-outline ${styles['page__tag']} text-green`}>首联系人</View>
                    )}
                  </View>
                  {getCheck(item) && <Icon name='check' size={iconSize} color={mergeTheme.colorBrand6} />}
                </View>
                <View className='flex flex-row justify-between items-center' style={{ width: '100%' }}>
                  <View className='flex flex-row items-center'>
                    <Text
                      className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''} `}
                    >
                      手机号码：
                    </Text>
                    <Text
                      className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''} `}
                    >
                      {item.phone}
                    </Text>
                  </View>
                  <View className='flex flex-row items-center'>
                    <Text
                      className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''} `}
                    >
                      角色：
                    </Text>
                    <Text
                      className={`${item.disabled ? styles['page__content__container__item__disabled'] : ''} ${getCheck(item) ? styles['page__content__container__item__active-item'] : ''} `}
                    >
                      {item.role}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>

      <FooterBtn
        onConfirm={() => {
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
