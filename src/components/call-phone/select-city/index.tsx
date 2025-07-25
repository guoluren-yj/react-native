import { Modal } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';

import ChechBoxTag from '@/components/checkbox-tag';
import FooterBtn from '@/components/footer-btn';

import styles from './index.module.scss';

type Tprops = {
  onCancel: () => void;
  onConfirm: (cityid: number) => void;
};
export default (props: Tprops) => {
  const { onCancel, onConfirm } = props;
  return (
    <Modal
      modalType='portal'
      visible
      animationDuration={600}
      popup
      animationType='slide-up'
      style={{
        backgroundColor: 'transparent'
      }}
    >
      <View className={`flex flex-col ${styles['component']}`}>
        <View className={`${styles['component__content']}`}>
          <View className={`${styles['component-top-box']}`}>
            <Text className={`${styles['component-top-box-title']}`}>
              请选择与人才期望城市或招聘需求城市相同的号码拨打，更容易接通哦！
            </Text>
          </View>
          <Text className=' text-title mt-32'>选择虚拟号归属地</Text>
          <View className=' mt-20'>
            <ChechBoxTag
              allKey={null}
              options={[
                {
                  dataKey: 1,
                  dataValue: '北京'
                }
              ]}
            />
          </View>
          <FooterBtn
            onCancel={onCancel}
            onConfirm={() => {
              onConfirm(1);
            }}
          />
        </View>
      </View>
    </Modal>
  );
};
