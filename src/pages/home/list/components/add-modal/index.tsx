import { Image, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-native';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import { RootState } from '@/store';
import { getPermission } from '@/utils/tools';

import AddClientIcon from '@/assets/images/home_add_client.png';
import AddTaskClientIcon from '@/assets/images/home_add_cllient_task.png';
import AddClueIcon from '@/assets/images/home_add_clue.png';
import AddTaskClueIcon from '@/assets/images/home_add_clue_task.png';
import FollowClientIcon from '@/assets/images/home_follow_client.png';
import FollowClueIcon from '@/assets/images/home_follow_clue.png';

import styles from './index.module.scss';

type TProps = {
  visible: boolean;
  onClose: () => void;
};

const AddModal = (props: TProps) => {
  const { t } = useTranslation(['home']);
  const Arr = [
    {
      title: t('home.list.addModal.addClue'),
      icon: AddClueIcon
    },
    {
      title: t('home.list.addModal.addClient'),
      icon: AddClientIcon
    },
    {
      title: t('home.list.addModal.addTaskClue'),
      icon: AddTaskClueIcon
    },
    {
      title: t('home.list.addModal.addTaskClient'),
      icon: AddTaskClientIcon
    },
    {
      title: t('home.list.addModal.followClue'),
      icon: FollowClueIcon
    },
    {
      title: t('home.list.addModal.followClient'),
      icon: FollowClientIcon
    }
  ];

  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const { visible, onClose } = props;
  const addClue = getPermission(btnList, `${APP_CODE}100037`);
  const addClient = getPermission(btnList, `${APP_CODE}10009`);
  const addClueTask = getPermission(btnList, `${APP_CODE}100039`);
  const addClientTask = getPermission(btnList, `${APP_CODE}100011`);
  const addClueFollow = getPermission(btnList, `${APP_CODE}100038`);
  const addClientFollow = getPermission(btnList, `${APP_CODE}100010`);

  const action = (item: any, index: number) => {
    onClose();
    switch (index) {
      case 0:
        {
          if (!addClue) {
            return;
          }
          Taro.navigateTo({ url: '/pages/clue/manage/add/index' });
        }
        break;
      case 1:
        {
          if (!addClient) {
            return;
          }
          Taro.navigateTo({ url: '/pages/client/add/index' });
        }
        break;
      case 2:
        {
          if (!addClueTask) {
            return;
          }
          Taro.navigateTo({ url: '/pages/clue/task/index' });
        }
        break;
      case 3:
        {
          if (!addClientTask) {
            return;
          }
          Taro.navigateTo({ url: '/pages/client/add-task/index' });
        }
        break;
      case 4:
        {
          if (!addClueFollow) {
            return;
          }
          Taro.navigateTo({
            url: `/pages/clue/follow/index`
          });
        }
        break;
      case 5:
        {
          if (!addClientFollow) {
            return;
          }
          Taro.navigateTo({ url: `/pages/client/add-follow/index` });
        }
        break;

      default:
        break;
    }
  };

  const renderItem = (item: any, index: number) => {
    return (
      <View key={index} className={styles['modal__item']} onClick={() => action(item, index)}>
        <Image className={styles['modal__item-icon']} src={item.icon} />
        <Text className={styles['modal__item-title']}>{item.title}</Text>
        {index === 0 && !addClue && <View className={styles['modal__item-disabled']} />}
        {index === 1 && !addClient && <View className={styles['modal__item-disabled']} />}
        {index === 2 && !addClueTask && <View className={styles['modal__item-disabled']} />}
        {index === 3 && !addClientTask && <View className={styles['modal__item-disabled']} />}
        {index === 4 && !addClueFollow && <View className={styles['modal__item-disabled']} />}
        {index === 5 && !addClientFollow && <View className={styles['modal__item-disabled']} />}
      </View>
    );
  };

  return (
    <Modal transparent visible={visible}>
      <View className={styles['modal__content']} onClick={onClose}>
        <View className={styles['modal__bottom']}>
          <View className={`flex flex-row items-center  ${styles['modal-top']} line-bottom `}>
            <Text className='text-title'>{t('home.list.addModal.add')}</Text>
          </View>
          <View className={styles['modal__list']}>{Arr.map((item, index) => renderItem(item, index))}</View>
        </View>
      </View>
    </Modal>
  );
};
export default AddModal;
