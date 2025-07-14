import { Icon } from '@ant-design/react-native';
import { ScrollView, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-native';

import styles from './index.module.scss';

const itemArr = [
  {
    title: '切换公司',
    icon: '',
    id: 0
  },
  {
    title: '版本更新',
    icon: '',
    id: 1
  },
  {
    title: '账号管理',
    icon: '',
    id: 2
  },
  {
    title: '退出登录',
    icon: '',
    id: 3
  }
];
type DrawerModalProps = {
  visible: boolean;
  onClose: () => void;
};

const DrawerContent: React.FC<DrawerModalProps> = (props) => {
  const { visible, onClose } = props;
  const [selectedItem, setSelectedItem] = useState(itemArr[0]);
  const { t } = useTranslation();

  const Item = (itemProps: any) => {
    const { item } = itemProps;
    return (
      <View
        className={`flex flex-row items-center ${styles['modal__item']} ${selectedItem.id === item.id ? `${styles['modal__item-selected']}` : ''}`}
        onClick={() => setSelectedItem(item)}
      >
        <View className='flex flex-row'>
          <Icon name='filter' />
          <Text className={styles['modal__item-title']}>{item.title}</Text>
        </View>
        <View className={styles['modal__item-icon']}>
          <Icon name='right' />
        </View>
      </View>
    );
  };

  const TopView = () => {
    return (
      <View className={`${styles['modal__top']} flex flex-row  items-center`}>
        <View className={styles['modal__top-image']} />
        <View className='flex flex-col'>
          <Text className={styles['modal__top-title']}>登录公司</Text>
          <Text className={styles['modal__top-des']}>上海问道天下数字科技有限公司</Text>
        </View>
      </View>
    );
  };

  return (
    <Modal transparent visible={visible}>
      <View className={styles['modal__content']} onClick={onClose}>
        <View className={styles['modal__content-left-box']} onClick={onClose}>
          <ScrollView>
            <TopView />
            {itemArr.map((item, index) => (
              <Item key={index} item={item} />
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default DrawerContent;
