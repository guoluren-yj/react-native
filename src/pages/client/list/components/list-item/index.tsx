import type { RootState } from '@/store';
import moduleName from '@/store';
import { Button, Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useDispatch, useSelector } from 'react-redux';

import { getTextByDict } from '@/utils/tools';

import StarRating from '@/components/star-rating';

import styles from './index.module.scss';

export default (props: { search?: Boolean; row?: any }) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { row } = props;

  return (
    <View
      className='flex flex-col'
      onClick={() => {
        console.log('点击了客户列表');
        Taro.navigateTo({
          url: `/pages/client/detail/index?detailId=${row?.id}`
        });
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
          <View className='font-bold fs-32 text-line-1'>{row?.companyName}</View>
          <View>
            <Text>{getTextByDict(fullDict['crm.customer.stage'], `${row?.stage || ''}`)}</Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row justify-between mb-10'>
            <Text>最后跟进：</Text>
            <Text>{row?.lastFollowTime}</Text>
          </View>
          <View className='mb-10'>
            <Text>{getTextByDict(fullDict['crm.company.type'], `${row?.companyType || ''}`)}</Text>
          </View>
        </View>
        <View className='flex flex-row justify-between mb-10'>
          <View className='flex flex-row justify-between mb-10'>
            <Text>客户星级：</Text>
            <StarRating value={row?.starRating} />
          </View>
          <View className='flex flex-row justify-between mb-10'>
            <Text>归属：</Text>
            <Text>{row?.principalIdValue}</Text>
          </View>
        </View>

        {!props.search ? (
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
              onPress={() => {
                const { id, companyName } = row;
                const params = {
                  sysIdentityConfigIds: [
                    {
                      dataKey: id,
                      dataValue: companyName
                    }
                  ]
                };
                Taro.navigateTo({ url: `/pages/client/add-follow/index?defaultValue=${JSON.stringify(params)}` });
              }}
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
              onPress={() => {
                const { id, companyName } = row;
                const params = {
                  sysIdentityConfigIds: [
                    {
                      dataKey: id,
                      dataValue: companyName
                    }
                  ]
                };
                Taro.navigateTo({ url: `/pages/client/add-task/index?defaultValue=${JSON.stringify(params)}` });
              }}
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
        ) : null}
      </View>
    </View>
  );
};
