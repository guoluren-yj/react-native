import { Icon } from '@ant-design/react-native';
import { Image, ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-native';
import { shallowEqual, useSelector } from 'react-redux';

import { RootState } from '@/store';
import useLogin from '@/utils/hooks/use-login';

import Alert from '@/components/alert';

import HomeCompanyIcon from '@/assets/images/home_company_icon.png';
import AccountIcon from '@/assets/images/info_account.png';
import ChangeIcon from '@/assets/images/info_change.png';
import ExitIcon from '@/assets/images/info_exit.png';
import VersionIcon from '@/assets/images/info_version.png';

import styles from './index.module.scss';

type DrawerModalProps = {
  visible: boolean;
  onClose: () => void;
};

const mapStateToProps = ({ user }: RootState) => ({
  user: user
});

const DrawerContent: React.FC<DrawerModalProps> = (props) => {
  const { t } = useTranslation(['home']);

  const itemArr = [
    {
      title: t('home.list.drawerContent.changeCompany'),
      icon: ChangeIcon,
      id: 0,
      url: 'pages/user/company/change/index'
    },
    {
      title: t('home.list.drawerContent.update'),
      icon: VersionIcon,
      id: 1,
      url: 'pages/common/application-version/index'
    },
    {
      title: t('home.list.drawerContent.account'),
      icon: AccountIcon,
      id: 2,
      url: 'pages/user/account/manger/index'
    },
    {
      title: t('home.list.drawerContent.exit'),
      icon: ExitIcon,
      id: 3,
      url: null
    }
  ];
  const { user } = useSelector(mapStateToProps, shallowEqual);

  const { visible, onClose } = props;
  const [selectedItem, setSelectedItem] = useState(itemArr[0]);
  const { loginOut } = useLogin();
  const [loginOunt, setLoginOut] = useState<boolean>(false);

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
            setLoginOut(true);
            return;
          }
        }}
        key={item.id}
      >
        <View className='flex flex-row items-center '>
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
          <Image
            className={`${styles['modal__top-image-box-image']} border-outline`}
            src={user?.tenantInfo?.logoUrl || HomeCompanyIcon}
          />
        </View>
        <View className='flex flex-col flex-1'>
          <Text className={styles['modal__top-title']}>{user?.userInfo?.userName || '-'}</Text>
          <Text className={styles['modal__top-des']}>{user?.tenantInfo?.tenantName}</Text>
        </View>
      </View>
    );
  };
  return (
    <>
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
      {loginOunt && (
        <Alert
          content={t('home.list.drawerContent.exitTitle')}
          onCancel={() => setLoginOut(false)}
          onConfirm={() => {
            setLoginOut(false);
            loginOut();
          }}
        />
      )}
    </>
  );
};

export default DrawerContent;
