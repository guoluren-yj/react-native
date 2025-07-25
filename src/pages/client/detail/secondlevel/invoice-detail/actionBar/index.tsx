import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import { deleteTask, editTask } from '@/services/home';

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
  info: any;
};
export default (props: Tprops) => {
  const taskStatus = props?.info?.taskStatus || 0;
  const [showModal, setShowModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const taskList = useRef<any>([]);

  useEffect(() => {
    taskList.current = [];
    switch (taskStatus) {
      case 0: // 未开始
        {
          taskList.current = [
            { dataKey: 1, dataValue: '进行中' },
            { dataKey: 2, dataValue: '已完成' },
            { dataKey: 3, dataValue: '已取消' }
          ];
        }
        break;
      case 1:
      case 4: // 进行中 已超时
        {
          taskList.current = [{ dataKey: 2, dataValue: '已完成' }];
        }
        break;

      default:
        break;
    }
  }, [taskStatus]);

  const editTaskAction = async (item: any) => {
    const { dataKey: newTaskStatus } = item[0];
    try {
      Taro.showLoading({
        title: '操作中..'
      });
      const res: any = await editTask({
        taskId: props?.info?.id,
        taskStatus: newTaskStatus,
        followContent: props?.info?.taskContent,
        followTime: props?.info?.followTime
      });
      if (res.result === 0) {
        setTimeout(() => {
          Taro.showToast({
            title: '修改成功'
          });
        }, 500);
      }
    } catch (error) {
    } finally {
      Taro.hideLoading();
    }
  };

  const deleteTaskAction = async () => {
    try {
      Taro.showLoading({
        title: '删除中..'
      });
      const res: any = await deleteTask(props?.info?.id);
      if (res.result === 0) {
        setTimeout(() => {
          Taro.showToast({
            title: '删除成功'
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
          paddingBottom: pxTransformNumber(40)
        }}
      >
        <View className='flex flex-row justify-between items-center px-32 ps-8'>
          <View
            className={`flex flex-col items-center ${![2, 3].includes(taskStatus) ? styles['page__footer-edit'] : styles['page__footer-no-edit']}`}
            onClick={() => {
              setShowModal(true);
            }}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='file-search' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              查看发票
            </Text>
          </View>
          <View
            className={`flex flex-col items-center ${![2, 3].includes(taskStatus) ? styles['page__footer-edit'] : styles['page__footer-no-edit']}`}
            onClick={() => {
              setShowModal(true);
            }}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='download' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              下载发票
            </Text>
          </View>
          <View
            className={`flex flex-col items-center ${[0].includes(taskStatus) ? styles['page__footer-edit'] : styles['page__footer-no-edit']}`}
            onClick={() => {}}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              编辑发票
            </Text>
          </View>
          <View
            className={`flex flex-col items-center ${[0, 3].includes(taskStatus) ? styles['page__footer-edit'] : styles['page__footer-no-edit']}`}
            onClick={() => {
              setDeleteModal(true);
            }}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='delete' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              删除发票
            </Text>
          </View>
        </View>
      </View>
      {showModal && (
        <ModalPopup
          headerText='变更当前状态为'
          list={taskList.current}
          onConfirm={(res: any) => {
            editTaskAction(res);
          }}
          onCancel={() => setShowModal(false)}
        />
      )}
      {deleteModal && (
        <Alert
          title='确认删除'
          content='确定要删除该条记录吗？'
          footerButtons={[
            {
              text: '取消',
              style: { color: '#999' },
              onPress: () => setDeleteModal(false)
            },
            {
              text: '确定',
              onPress: () => deleteTaskAction()
            }
          ]}
        />
      )}
    </>
  );
};
