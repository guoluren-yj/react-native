import { Text, View } from '@tarojs/components';

export default (props: { data: any }) => {
  return (
    <View>
      {props.data?.map((item: any) => {
        return (
          <Text key={item.fileName} className='text-tip text-link'>
            {item?.fileName}
          </Text>
        );
      })}
    </View>
  );
};
