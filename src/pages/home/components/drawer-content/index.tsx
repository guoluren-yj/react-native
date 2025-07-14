import { ScrollView, Text, View } from '@tarojs/components';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-native';

import styles from './index.module.scss';

const itemArr = [
  {
    title: '切换公司',
    icon: ''
  },
  {
    title: '版本更新',
    icon: ''
  },
  {
    title: '账号管理',
    icon: ''
  },
  {
    title: '退出登录',
    icon: ''
  }
];
type DrawerModalProps = {
  visible: boolean;
  onClose: () => void;
};

const DrawerContent: React.FC<DrawerModalProps> = (props) => {
  const { visible, onClose } = props;
  const { t } = useTranslation();

  const Item = (item: any) => {
    return <View></View>;
  };

  return (
    <Modal transparent visible={visible}>
      <View className={styles['modal__content']} onClick={onClose}>
        <View
          className={styles['modal__content-left-box']}
          onClick={() => {
            console.log('点击了');
          }}
        >
          <ScrollView>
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
