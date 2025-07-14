import { mergeTheme } from '@/theme';
import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';

import styles from './index.module.scss';

const Page: React.FC = () => {
  return (
    <View className={styles['page']}>
      <View className={styles['page__header']}>
        <View
          onClick={() => {
            console.log(123);
            Taro.navigateTo({
              url: `/pages/client/search/index`
            });
          }}
        >
          <Icon name='search' color={mergeTheme.color_icon_base} size={20} />
        </View>
        <View className={styles['page__header-title']}>客户</View>
        <View className='flex flex-row'>
          <Text className='text-line-1 fs-28 mr-10'>筛选</Text>
          <Icon name='filter' color={mergeTheme.color_icon_base} />
        </View>
      </View>

      <View className={styles['page__total']}>
        <View>共3923条</View>
        <View className='flex flex-row items-center'>
          <Icon name='plus-circle' color={mergeTheme.color_icon_base} size={18} />
          <View className='text-line-2 fs-28 ml-10'>客户</View>
        </View>
      </View>

      <View
        className='flex flex-col'
        onClick={() => {
          console.log('点击了客户列表');
        }}
      >
        <View className={`${styles['page__list-item']} rounded-16`}>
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
    </View>
  );
};

export default Page;
