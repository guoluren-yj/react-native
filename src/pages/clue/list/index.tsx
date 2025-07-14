import { Button, Icon } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { text } from 'stream/consumers';

import styles from './index.module.scss';

const Page: React.FC = () => {
  return (
    <View
      className={styles['page']}
      onClick={() => {
        Taro.navigateTo({
          url: `/pages/clue/detail/index`
        });
      }}
    >
      <View className={styles['page__header']}>
        <Icon name='search' />
        <View className={styles['page__header-title']}>线索管理</View>
        <View>
          <Icon name='filter' />
          筛选
        </View>
      </View>

      <View className={styles['page__total']}>
        <View>共3923条</View>
        <View className='flex flex-row'>
          <Icon name='plus-circle' />
          线索
        </View>
      </View>

      <View className='flex flex-col bg-white'>
        <View className={styles['page__list-item']}>
          <View className='flex flex-row justify-between mb-10'>
            <View className='font-bold fs-32'>上海术语科技有限公司</View>
            <View>初步意向</View>
          </View>
          <View className='mb-10'>联系人姓名：李晓红</View>
          <View className='flex flex-row justify-between mb-20'>
            <View>手机号码：18666323369</View>
            <View>归属：张思德</View>
          </View>
          <View className='flex flex-row justify-between px-10'>
            <View>客户名称</View>
            <View className='text-black'>深圳封神科技有限公司深圳封神科技有限公司深圳封神科技有限公司</View>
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
              跟进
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
              任务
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
              电话
            </Button>
          </View>
        </View>

        <View className={styles['page__list-item']}>
          <View className='flex flex-row justify-between mb-10'>
            <View className='font-bold fs-32'>上海术语科技有限公司</View>
            <View>初步意向</View>
          </View>
          <View className='mb-10'>联系人姓名：李晓红</View>
          <View className='flex flex-row justify-between'>
            <View>手机号码：18666323369</View>
            <View>归属：张思德</View>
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
              跟进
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
              任务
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
              电话
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Page;
