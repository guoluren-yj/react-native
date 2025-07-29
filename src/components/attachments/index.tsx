import { Text, View } from '@tarojs/components';

export default (props: { data: any }) => {
  return (
    <View className='flex-right' style={{ textAlign: 'right', width: '100%' }}>
      {props.data?.map((item: any) => {
        return (
          <Text
            key={item.fileName}
            className='text-tip text-link flex-right'
            style={{ textAlign: 'right', width: '100%' }}
          >
            {item?.fileName?.length > 20 ? item?.fileName?.substring(0, 20) + '...' : item?.fileName}
          </Text>
        );
      })}
    </View>
  );
};
