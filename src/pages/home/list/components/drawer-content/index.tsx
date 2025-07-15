import { Icon } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import { pxTransform } from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-native';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';
import AccountIcon from '@/assets/images/info_account.png';
import ChangeIcon from '@/assets/images/info_change.png';
import ExitIcon from '@/assets/images/info_exit.png';
import VersionIcon from '@/assets/images/info_version.png';

import styles from './index.module.scss';

const itemArr = [
  {
    title: '切换公司',
    icon: ChangeIcon,
    id: 0
  },
  {
    title: '版本更新',
    icon: VersionIcon,
    id: 1
  },
  {
    title: '账号管理',
    icon: AccountIcon,
    id: 2
  },
  {
    title: '退出登录',
    icon: ExitIcon,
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

  const renderItem = (item: any) => {
    return (
      <View
        className={`flex flex-row items-center ${styles['modal__item']} ${selectedItem.id === item.id ? `${styles['modal__item-selected']}` : ''}`}
        onClick={() => setSelectedItem(item)}
        key={item.id}
      >
        <View className='flex flex-row'>
          <Image src={item.icon} className={styles['modal__item-image']} />
          <Text className={styles['modal__item-title']}>{item.title}</Text>
        </View>
        <View className={styles['modal__item-icon']}>
          <Icon name='right' color='#A7ABB2' />
        </View>
      </View>
    );
  };

  const renderTopView = () => {
    return (
      <View className={`${styles['modal__top']} flex flex-row  items-center`}>
        <View className={styles['modal__top-image-box']}>
          <Image className={styles['modal__top-image']} src={HomeCompanyIcon} />
        </View>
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
            {renderTopView()}
            {itemArr.map((item, index) => renderItem(item))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default DrawerContent;
