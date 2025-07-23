import type { RootState } from '@/store';
import { Icon, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import { receive, updateStatus } from '@/services/clue';

import ModalPopupSelect from '@/components/modal-popup-select';

import clue_add_follow from '@/assets/images/clue/clue_add_follow.png';
import clue_add_task from '@/assets/images/clue/clue_add_task.png';
import clue_call from '@/assets/images/clue/clue_call.png';
import clue_change_client from '@/assets/images/clue/clue_change_client.png';
import clue_change_status from '@/assets/images/clue/clue_change_status.png';
import clue_del from '@/assets/images/clue/clue_del.png';
import clue_edit from '@/assets/images/clue/clue_edit.png';
import clue_get from '@/assets/images/clue/clue_get.png';
import clue_release from '@/assets/images/clue/clue_release.png';
import clue_transfer from '@/assets/images/clue/clue_transfer.png';

import styles from './index.module.scss';

const stylesSt = StyleSheet.create({
  textDefault: {
    marginTop: pxTransformNumber(8),
    fontSize: pxTransformNumber(22),
    color: mergeTheme.colorGray10
  }
});

type ComponentProps = {
  detail: any;
  onChange?: () => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);

  const { detail, onChange } = props;

  /** 更多操作弹窗 */
  const [moreVisible, setMoreVisible] = useState<any>(null);
  /** 选择弹窗 */
  const [modalVisible, setModalVisible] = useState<any>(null);
  const metaValueRef = useRef<{
    dict?: string;
    type?: string;
  }>({});

  const btns = [
    {
      title: '写新跟进',
      type: 'follow',
      icon: clue_add_follow
    },
    {
      title: '新建任务',
      type: 'task',
      icon: clue_add_task
    },
    {
      title: '转为客户',
      type: 'change_client',
      icon: clue_change_client
    },
    {
      title: '变更状态',
      type: 'clue_change_status',
      icon: clue_change_status
    },
    {
      title: '领取线索',
      type: 'clue_get',
      icon: clue_get
    },
    {
      title: '转移线索',
      type: 'clue_transfer',
      icon: clue_transfer
    },
    {
      title: '释放线索',
      type: 'clue_release',
      icon: clue_release
    },
    {
      title: '拨打电话',
      type: 'clue_call',
      icon: clue_call
    },
    {
      title: '编辑线索',
      type: 'clue_edit',
      icon: clue_edit
    },
    {
      title: '转移线索',
      type: 'clue_del',
      icon: clue_del
    }
  ];

  /** 操作成功 */
  const opertionSuccess = () => {
    Taro.showToast({
      mask: true,
      title: '操作成功',
      duration: 1000
    });
    setMoreVisible(false);
    setTimeout(() => {
      onChange?.();
    }, 1500);
    metaValueRef.current = {};
  };

  /** 确认操作 */
  const confirmOpertions = async (type: string, data: any) => {
    try {
      if (type === 'clue_change_status') {
        await updateStatus({
          bizId: detail.id,
          status: data && data[0]?.dataKey
        });
      }
      opertionSuccess();
    } catch (error) {
      console.info(error);
    }
  };

  /** 处理操作 */
  const handleOpertions = async (type: string) => {
    if (type === 'follow') {
      setMoreVisible(false);
      Taro.navigateTo({
        url: `/pages/clue/follow/index?clientId=${detail.id}&clientName=${detail.companyName}&clientStatus=${detail.status}`
      });
    }

    if (type === 'task') {
      setMoreVisible(false);
      Taro.navigateTo({
        url: `/pages/clue/task/index?clientId=${detail.id}`
      });
    }

    if (type === 'change_client') {
      if (detail.isTransformCustomer === 1) {
        Taro.showToast({
          title: '已转为客户，无需操作',
          icon: 'none'
        });
        return;
      }
      setMoreVisible(false);
      Taro.navigateTo({
        url: `/pages/client/add/index?leadsId=${detail.id}`
      });
    }

    if (type === 'clue_change_status') {
      metaValueRef.current.dict = 'crm.leads.status';
      metaValueRef.current.type = type;
      setModalVisible(true);
    }

    if (type === 'clue_get') {
      Taro.showModal({
        title: '是否确认领取该线索？',
        content: '领取后N天后未跟进，线索将自动转为公共线索',
        success: async (res) => {
          if (res.confirm) {
            await receive({
              id: detail.id
            });
            Taro.showToast({
              mask: true,
              title: '操作成功',
              duration: 2000
            });
            opertionSuccess();
          }
        }
      });
    }

    // if (type === 'getClient') {
    //   Taro.showModal({
    //     title: '是否确认领取该客户？',
    //     content: '领取后X天后未跟进，客户将自动进入公海',
    //     success: async (res) => {
    //       if (res.confirm) {
    //         await claimTenantCustomer({
    //           tenantCustomerId: detail.id
    //         });
    //         Taro.showToast({
    //           mask: true,
    //           title: '操作成功',
    //           duration: 2000
    //         });
    //         setModalOpertionVisible(false);
    //         setTimeout(() => {
    //           loadDetail();
    //         }, 2000);
    //       }
    //     }
    //   });
    // }

    // if (type === 'moveWaters') {
    //   const callBack = async () => {
    //     await releaseTenantCustomer({
    //       tenantCustomerId: detail.id
    //     });
    //     Taro.showToast({
    //       mask: true,
    //       title: '操作成功',
    //       duration: 2000
    //     });
    //     setModalOpertionVisible(false);
    //     setTimeout(() => {
    //       loadDetail();
    //     }, 2000);
    //   };
    //   const fn = () => {
    //     Taro.showModal({
    //       title: '释放确认',
    //       content: '确认要释放该客户吗？',
    //       success: async (res) => {
    //         if (res.confirm) {
    //           callBack();
    //         }
    //       }
    //     });
    //   };
    //   if (detail.principalIdValue) {
    //     fn();
    //   } else {
    //     callBack();
    //   }
    // }

    if (type === 'transferCustomers') {
      console.log('转移客户');
    }
  };

  /** 渲染按钮 */
  const renderItem = (item: any, index: number) => {
    return (
      <View
        key={index}
        className={`${styles['modal__item']} items-center`}
        onClick={() => {
          handleOpertions(item.type);
        }}
      >
        <Image className={styles['modal__item-icon']} src={item.icon} />
        <Text className={`${styles['modal__item-title']} text-center`}>{item.title}</Text>
      </View>
    );
  };

  return (
    <View className={`${styles['component']}`}>
      <View className='flex flex-row justify-between items-center px-32 ps-8'>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            写新跟进
          </Text>
        </View>

        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='plus' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            新建任务
          </Text>
        </View>

        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='user-switch' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            转为客户
          </Text>
        </View>

        <View
          className='flex flex-col items-center'
          onClick={() => {
            setMoreVisible(true);
          }}
        >
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='ellipsis' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            更多操作
          </Text>
        </View>
      </View>

      {moreVisible && (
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
          <View className={`${styles.page}`} onClick={() => {}}>
            <View
              className={`${styles['page__content']}`}
              onClick={(e) => {
                e.stopPropagation?.();
              }}
            >
              <View
                className={`${styles['page__content__header']} flex flex-row justify-center items-center line-bottom`}
              >
                更多操作
              </View>
              <View className={`${styles['modal__list']} flex flex-col`}>
                <View className='flex flex-row flex-wrap'>{btns.map((item, index) => renderItem(item, index))}</View>
              </View>
              <View className={`${styles['page__content__container']}`}>
                <View
                  className={`${styles['page__content__container__item']} flex flex-col justify-center items-center`}
                  onClick={() => {}}
                >
                  <View className={`${styles['page__content__container__underline']}`}></View>
                  <View
                    className={`${styles['page__content__header__cancel']} fs-28`}
                    onClick={() => {
                      setMoreVisible(false);
                    }}
                  >
                    取消
                  </View>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* 单列选择弹框 */}
      {modalVisible && (
        <ModalPopupSelect
          list={fullDict[metaValueRef.current?.dict || '']}
          mode='single'
          onConfirm={(data) => {
            setModalVisible(false);
            confirmOpertions(metaValueRef.current?.type || '', data);
          }}
          onCancel={() => {
            setModalVisible(false);
          }}
        />
      )}
    </View>
  );
};

export default Component;
