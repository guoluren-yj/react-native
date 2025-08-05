import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { getPermission, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { deleteTask, editTask } from '@/services/home';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import Alert from '@/components/alert';
import ModalPopup from '@/components/modal-popup-select';

import styles from './index.module.scss';

const stylesSt = StyleSheet.create({
  textDefault: {
    marginTop: pxTransformNumber(8),
    fontSize: pxTransformNumber(22),
    color: mergeTheme.colorGray10
  }
});

type Tprops = {
  taskInfo: any;
  actionType: (type: number) => void; //  1 编辑 2，修改
};

export default (props: Tprops) => {
  const { t } = useTranslation(['commonPage', 'common']);
  const insets = useSafeAreaInsets();
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const { taskInfo } = props;
  const taskStatus = props?.taskInfo?.taskStatus || 0;

  const [showModal, setShowModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const taskList = useRef<any>([]);
  const ischangeTask = getPermission(btnList, `${APP_CODE}100034`);
  const isEditTask = getPermission(btnList, `${APP_CODE}100035`);
  const isDeleteClue = getPermission(btnList, `${APP_CODE}100036`);

  useDidShow(() => {
    const newValue: any = getData('taskDetailStatusToComplete');
    if (newValue) {
      editTaskAction([
        {
          dataKey: 2
        }
      ]);
      resetData('taskDetailStatusToComplete');
    }
  });

  useEffect(() => {
    taskList.current = [];
    switch (taskStatus) {
      case 0: // 未开始
        {
          taskList.current = [
            { dataKey: 1, dataValue: t('missionLogDetail.progress') },
            { dataKey: 2, dataValue: t('missionLogDetail.completed') },
            { dataKey: 3, dataValue: t('missionLogDetail.cancelled') }
          ];
        }
        break;
      case 1:
      case 4: // 进行中 已超时
        {
          taskList.current = [{ dataKey: 2, dataValue: t('missionLogDetail.completed') }];
        }
        break;

      default:
        break;
    }
  }, [taskStatus]);

  /** 变更状态 */
  const editTaskAction = async (item: any) => {
    try {
      const { dataKey: newTaskStatus } = item[0];
      Taro.showLoading({
        title: t('common:message.actionLoading')
      });
      const res: any = await editTask({
        taskId: props?.taskInfo?.id,
        taskStatus: newTaskStatus,
        followContent: props?.taskInfo?.taskContent,
        followTime: props?.taskInfo?.followTime
      });
      if (res.result === 0) {
        setTimeout(() => {
          Taro.showToast({
            title: t('common:message.editSuccess')
          });
        }, 500);
        props.actionType(2);
      }
    } catch (error) {
      console.info(error);
    } finally {
      Taro.hideLoading();
    }
  };

  /** 删除任务 */
  const deleteTaskAction = async () => {
    try {
      Taro.showLoading({
        title: t('common:message.delLoading')
      });
      const res: any = await deleteTask(props?.taskInfo?.id);
      if (res.result === 0) {
        setTimeout(() => {
          Taro.showToast({
            title: t('common:message.delSuccess')
          });
        }, 500);
        setDeleteModal(false);
        Taro.navigateBack();
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  return (
    <>
      <View
        className={`${styles['page__footer']} ps-pxTransformNumber(16)`}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: '#fff',
          zIndex: 999,
          paddingBottom: insets.bottom < pxTransformNumber(60) ? pxTransformNumber(60) : insets.bottom
        }}
      >
        <View className='flex flex-row justify-between items-center px-32 ps-8'>
          <TouchableOpacityIcon
            onPress={() => {
              if ([2, 3].includes(taskStatus) || props?.taskInfo?.isTransformCustomer === 1 || !ischangeTask) {
                return;
              }
              setShowModal(true);
            }}
            styles={{
              opacity:
                [2, 3].includes(taskStatus) || props?.taskInfo?.isTransformCustomer === 1 || !ischangeTask ? 0.5 : 1
            }}
          >
            <View className='flex flex-col items-center'>
              <View style={{ borderRadius: pxTransformNumber(16) }}>
                <Icon name='plus' color={mergeTheme.colorGray10} size={iconSize} />
              </View>
              <Text className='text-content' style={stylesSt.textDefault}>
                {t('commonPage:missionLogDetail.changeStatus')}
              </Text>
            </View>
          </TouchableOpacityIcon>
          <TouchableOpacityIcon
            onPress={() => {
              if (![0].includes(taskStatus) || props?.taskInfo?.isTransformCustomer === 1 || !isEditTask) {
                return;
              }
              props.actionType(1);
            }}
            styles={{
              opacity: ![0].includes(taskStatus) || props?.taskInfo?.isTransformCustomer === 1 || !isEditTask ? 0.5 : 1
            }}
          >
            <View
              className={`flex flex-col items-center ${[0].includes(taskStatus) || props?.taskInfo?.isTransformCustomer === 1 || !isEditTask ? styles['page__footer-edit'] : styles['page__footer-no-edit']}`}
            >
              <View style={{ borderRadius: pxTransformNumber(16) }}>
                <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
              </View>
              <Text className='text-content' style={stylesSt.textDefault}>
                {t('commonPage:missionLogDetail.editTask')}
              </Text>
            </View>
          </TouchableOpacityIcon>
          <TouchableOpacityIcon
            onPress={() => {
              if (![0, 3].includes(taskStatus) || props?.taskInfo?.isTransformCustomer === 1 || !isDeleteClue) {
                return;
              }
              setDeleteModal(true);
            }}
            styles={{
              opacity:
                ![0, 3].includes(taskStatus) || props?.taskInfo?.isTransformCustomer === 1 || !isDeleteClue ? 0.5 : 1
            }}
          >
            <View className='flex flex-col items-center'>
              <View style={{ borderRadius: pxTransformNumber(16) }}>
                <Icon name='delete' color={mergeTheme.colorGray10} size={iconSize} />
              </View>
              <Text className='text-content' style={stylesSt.textDefault}>
                {t('commonPage:missionLogDetail.deleteTask')}
              </Text>
            </View>
          </TouchableOpacityIcon>
        </View>
      </View>

      {showModal && (
        <ModalPopup
          headerText={t('commonPage:missionLogDetail.changeCurrentStatusTo')}
          list={taskList.current}
          onConfirm={(res: any) => {
            const { dataKey: newTaskStatus } = res[0];
            if (newTaskStatus === 2 && taskInfo.bizType === 1) {
              Taro.navigateTo({
                url: `/pages/clue/follow/index?clientId=${taskInfo.businessId ?? ''}&clientName=${encodeURIComponent(taskInfo?.companyName) ?? ''}&clientStatus=${taskInfo.businessStatus ?? ''}&from=changeTaskStatus`
              });
              return;
            }
            if (newTaskStatus === 2 && taskInfo.bizType === 2) {
              const params = {
                sysIdentityConfigIds: [
                  {
                    dataKey: taskInfo?.businessId,
                    dataValue: encodeURIComponent(taskInfo?.companyName)
                  }
                ]
              };
              Taro.navigateTo({
                url: `/pages/client/add-follow/index?defaultValue=${JSON.stringify(params)}&from=changeTaskStatus`
              });
              return;
            }
            editTaskAction(res);
          }}
          onCancel={() => setShowModal(false)}
        />
      )}

      {deleteModal && (
        <Alert
          title={t('commonPage:missionLogDetail.confirmDelete')}
          content={t('commonPage:missionLogDetail.confirmDeleteContent')}
          footerButtons={[
            {
              text: t('common:button.cancel'),
              style: { color: '#999' },
              onPress: () => setDeleteModal(false)
            },
            {
              text: t('common:button.confirm'),
              onPress: () => deleteTaskAction()
            }
          ]}
        />
      )}
    </>
  );
};
