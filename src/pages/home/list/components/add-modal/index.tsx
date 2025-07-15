import { Image, Text, View } from '@tarojs/components';
import { Modal } from 'react-native';

import AddClientIcon from '@/assets/images/home_add_client.png';
import AddClueIcon from '@/assets/images/home_add_clue.png';
import AddTaskIcon from '@/assets/images/home_add_task.png';
import FollowClientIcon from '@/assets/images/home_follow_client.png';
import FollowClueIcon from '@/assets/images/home_follow_clue.png';

import styles from './index.module.scss';

const Arr = [
  {
    title: '添加线索',
    icon: AddClueIcon
  },
  {
    title: '添加客户',
    icon: AddClientIcon
  },
  {
    title: '新建任务',
    icon: AddTaskIcon
  },
  {
    title: '跟进线索',
    icon: FollowClueIcon
  },
  {
    title: '跟进客户',
    icon: FollowClientIcon
  }
];

type TProps = {
  visible: boolean;
  onClose: () => void;
};

const AddModal = (props: TProps) => {
  const { visible, onClose } = props;

  const renderItem = (item: any, index: number) => {
    return (
      <View key={index} className={styles['modal__item']}>
        <Image className={styles['modal__item-icon']} src={item.icon} />
        <Text className={styles['modal__item-title']}>{item.title}</Text>
        <View className={styles['modal__item-disabled']} />
      </View>
    );
  };

  return (
    <Modal transparent visible={visible}>
      <View className={styles['modal__content']} onClick={onClose}>
        <View className={styles['modal__bottom']}>
          <View className={`flex flex-row items-center  ${styles['modal-top']} line-bottom `}>
            <Text className='text-title'>新增</Text>
          </View>
          <View className={styles['modal__list']}>{Arr.map((item, index) => renderItem(item, index))}</View>
        </View>
      </View>
    </Modal>
  );
};
export default AddModal;
