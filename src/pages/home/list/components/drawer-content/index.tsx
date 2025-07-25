import { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import { Icon } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-native';
import { shallowEqual, useSelector } from 'react-redux';

import { StorageKeys, removeStorage } from '@/utils/storage';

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
    id: 0,
    url: 'pages/user/company/change/index'
  },
  {
    title: '版本更新',
    icon: VersionIcon,
    id: 1,
    url: 'pages/common/application-version/index'
  },
  {
    title: '账号管理',
    icon: AccountIcon,
    id: 2,
    url: 'pages/user/account/manger/index'
  },
  {
    title: '退出登录',
    icon: ExitIcon,
    id: 3,
    url: null
  }
];
type DrawerModalProps = {
  visible: boolean;
  onClose: () => void;
};

const mapStateToProps = ({ user }: RootState) => ({
  user: user
});

const DrawerContent: React.FC<DrawerModalProps> = (props) => {
  const { user } = useSelector(mapStateToProps, shallowEqual);

  const { visible, onClose } = props;
  const [selectedItem, setSelectedItem] = useState(itemArr[0]);
  const { t } = useTranslation();

  const renderItem = (item: any) => {
    return (
      <View
        className={`flex flex-row items-center ${styles['modal__item']} ${selectedItem.id === item.id ? `${styles['modal__item-selected']}` : ''}`}
        onClick={() => {
          setSelectedItem(item);
          onClose();
          if (item.url) {
            Taro.navigateTo({
              url: item.url
            });
            return;
          }
          if (item.id === 3) {
            Taro.showModal({
              title: '确定要退出登录？',
              content: '',
              confirmColor: mergeTheme.colorBrand6,
              success: function (res) {
                if (res.confirm) {
                  removeStorage(StorageKeys.Token);
                  removeStorage(StorageKeys.Cid);
                  removeStorage(StorageKeys.TenantId);
                  removeStorage(StorageKeys.UserInfo);
                  Taro.redirectTo({
                    url: '/pages/user/account/login/index'
                  });
                } else if (res.cancel) {
                  console.log('用户点击取消');
                }
              }
            });
            return;
          }
        }}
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
          <Image className={styles['modal__top-image']} src={user.user?.companyInfo?.companyLogo || HomeCompanyIcon} />
        </View>
        <View className='flex flex-col'>
          <Text className={styles['modal__top-title']}>{user.user?.userInfo?.realName || '-'}</Text>
          <Text className={styles['modal__top-des']}>{user.user?.companyInfo?.name}</Text>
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
