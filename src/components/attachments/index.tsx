import { Text, View } from '@tarojs/components';

export default (props: { data: any }) => {
  return (
    <View>
      {props.data?.map((item: any) => {
        return (
          <Text key={item.fileName} className='text-tip text-link'>
            {item?.fileName?.length > 20 ? item?.fileName?.substring(0, 20) + '...' : item?.fileName}
          </Text>
        );
      })}
    </View>
  );
};
