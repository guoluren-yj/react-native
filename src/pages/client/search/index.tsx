import { mergeTheme } from '@/theme';
import { Button, Icon, Input, Tabs } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { ScrollView } from 'react-native';

import useModel from './model';

import styles from './index.module.scss';

const Page: React.FC = () => {
  const { value, border, setValue, list, setList, setBorder, isHistory, setIsHistory, historyData, setHistoryData } =
    useModel();

  const tabs2 = [{ title: '线索' }, { title: '客户' }];

  const renderContent = (tab: any, index: any) => {
    return (
      <ScrollView key={index} style={{ backgroundColor: '#fff', height: Taro.getSystemInfoSync().screenHeight - 150 }}>
        {list?.map((item, key: number) => {
          return (
            <View
              key={key}
              className='flex flex-col'
              onClick={() => {
                console.log('点击了客户列表');
              }}
            >
              <View
                className={`${styles['page__list-item']} rounded-16`}
                style={{
                  borderBottomWidth: 1,
                  borderColor: '#e8e8e8'
                }}
              >
                <View className='flex flex-row justify-between mb-10'>
                  <View className='font-bold fs-32 text-line-1'>上海术语科技有限公司</View>
                  <View>
                    <Text>初步意向</Text>
                  </View>
                </View>
                <View className='flex flex-row justify-between mb-10'>
                  <View className='flex flex-row justify-between mb-10'>
                    <Text>最后跟进：</Text>
                    <Text>2023.12.12</Text>
                  </View>
                  <View className='mb-10'>
                    <Text>已启动</Text>
                  </View>
                </View>
                <View className='flex flex-row justify-between mb-10'>
                  <View className='flex flex-row justify-between mb-10'>
                    <Text>客户星级：</Text>
                    <Text className='text-yellow'>☆☆☆☆☆</Text>
                  </View>
                  <View className='flex flex-row justify-between mb-10'>
                    <Text>归属：</Text>
                    <Text>杨景</Text>
                  </View>
                </View>

                <View className='flex flex-row justify-between align-center'>
                  <Button
                    styles={{
                      ghostRawText: {
                        color: '#333'
                      },
                      ghostRaw: {
                        borderColor: '#fff'
                      }
                    }}
                    size='small'
                    type='ghost'
                  >
                    <View className='flex flex-row'>
                      <Icon name='edit' size={18} />
                      <Text className='ml-10'>跟进</Text>
                    </View>
                  </Button>
                  <Button
                    styles={{
                      ghostRawText: {
                        color: '#333'
                      },
                      ghostRaw: {
                        borderColor: '#fff'
                      }
                    }}
                    size='small'
                    type='ghost'
                  >
                    <View className='flex flex-row'>
                      <Icon name='folder-add' size={18} />
                      <Text className='ml-10'>任务</Text>
                    </View>
                  </Button>
                  <Button
                    styles={{
                      ghostRawText: {
                        color: '#333'
                      },
                      ghostRaw: {
                        borderColor: '#fff'
                      }
                    }}
                    size='small'
                    type='ghost'
                  >
                    <View className='flex flex-row'>
                      <Icon name='phone' size={18} />
                      <Text className='ml-10'>电话</Text>
                    </View>
                  </Button>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <View className={`${styles['page']} flex justify-between items-center`}>
      <View className={`${styles['page__header']} flex flex-row justify-between`}>
        {/* 返回箭头 */}
        <View
          onClick={() => {
            console.log(123);
            Taro.navigateBack({
              delta: 1
            });
          }}
        >
          <Icon name='left' color={mergeTheme.color_icon_base} size={24} />
        </View>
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
          prefix={<Icon name='search' color={border.color ? border.color : mergeTheme.color_icon_base} size={24} />}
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
                <Icon name='close' color='#fff' size={16} />
              </View>
            ) : null
          }
          selectionColor={border?.color}
          style={{
            maxWidth: '95%',
            backgroundColor: value ? '#fff' : '#fff',
            borderRadius: mergeTheme.radius_md,
            ...border
          }}
          inputStyle={{
            color: border.color
          }}
          onSubmitEditing={() => {
            console.log(value);
            setIsHistory(false);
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

      {isHistory ? (
        <View className='page-container px-32'>
          <View className='flex flex-row justify-between items-center mt-10 mb-10'>
            <Text className='fs-28'>历史搜索</Text>
            <View
              className='flex flex-row items-center'
              onClick={() => {
                Taro.showModal({
                  title: '提示',
                  content: '确认清空历史记录？',
                  confirmColor: '#2660FF',
                  success: function (res) {
                    if (res.confirm) {
                      setHistoryData([]);
                      console.log('用户点击确定');
                    } else if (res.cancel) {
                      console.log('用户点击取消');
                    }
                  }
                });
              }}
            >
              <Icon name='delete' size={20} />
              <Text>清空</Text>
            </View>
          </View>
          {historyData && historyData.length > 0 ? (
            historyData.map((item: string, idx: number) => (
              <View
                key={idx}
                style={{
                  borderBottomWidth: 1,
                  borderColor: '#e8e8e8'
                }}
                onClick={() => {
                  setValue(item);
                  setIsHistory(false);
                  setBorder({
                    borderWidth: 1,
                    borderColor: '#2660FF',
                    color: '#1679FF'
                  });
                  Taro.showLoading({
                    title: '加载中',
                    mask: true
                  });
                  setTimeout(() => {
                    Taro.hideLoading();
                  }, 3000);
                }}
              >
                <Text style={{ color: '#999', fontSize: 16 }} className='ps-16'>
                  {item}
                </Text>
              </View>
            ))
          ) : (
            <View className='px-24 py-24'>
              <Text style={{ color: '#ccc', fontSize: 16 }}>暂无历史搜索</Text>
            </View>
          )}
        </View>
      ) : (
        <View style={{ width: '100%' }}>
          <Tabs
            tabs={tabs2}
            initialPage={0}
            swipeable={false}
            tabBarPosition='top'
            tabBarUnderlineStyle={{ backgroundColor: '#2660FF' }}
            tabBarActiveTextColor='#2660FF'
          >
            {tabs2.map((tab, index) => renderContent(tab, index))}
          </Tabs>
        </View>
      )}
    </View>
  );
};

export default Page;
