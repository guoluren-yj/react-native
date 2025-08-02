import { Icon, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { getPermission, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import { deleteClue, receive, release, transferClue, updateStatus } from '@/services/clue';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import CallPhone from '@/components/call-phone/call-phone';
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
  onChange?: (type?: string) => void;
};

const Component: React.FC<ComponentProps> = (props) => {
  const insets = useSafeAreaInsets();
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const businessParameters = useSelector((state: RootState) => state.user.businessParameters);
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const addClueFollow = getPermission(btnList, `${APP_CODE}100038`);
  const addClueTask = getPermission(btnList, `${APP_CODE}100039`);
  const changeClient = getPermission(btnList, `${APP_CODE}100040`);
  const clueChangeStatus = getPermission(btnList, `${APP_CODE}100044`);
  const clueGet = getPermission(btnList, `${APP_CODE}100045`);
  const clueTransfer = getPermission(btnList, `${APP_CODE}100046`);
  const clueRelease = getPermission(btnList, `${APP_CODE}100047`);
  const callPhone = getPermission(btnList, `${APP_CODE}100012`);
  const editClue = getPermission(btnList, `${APP_CODE}100043`);
  const isDeleteClue = getPermission(btnList, `${APP_CODE}100042`);

  const { detail, onChange } = props;

  /** 更多操作弹窗 */
  const [moreVisible, setMoreVisible] = useState<any>(null);
  /** 选择弹窗 */
  const [modalVisible, setModalVisible] = useState<any>(null);
  const metaValueRef = useRef<{
    dict?: string;
    type?: string;
  }>({});
  /** 拨打电话弹窗 */
  const [callPhoneVisible, setCallPhoneVisible] = useState(false);

  const btns = [
    {
      title: '写新跟进',
      type: 'follow',
      icon: clue_add_follow,
      disabled: detail?.isTransformCustomer === 1 || !addClueFollow
    },
    {
      title: '新建任务',
      type: 'task',
      icon: clue_add_task,
      disabled: detail?.isTransformCustomer === 1 || !addClueTask
    },
    {
      title: '转为客户',
      type: 'change_client',
      icon: clue_change_client,
      disabled: detail?.isTransformCustomer === 1 || detail?.leadsInfo?.pond == 1 || !changeClient
    },
    {
      title: '变更状态',
      type: 'clue_change_status',
      icon: clue_change_status,
      disabled: detail?.isTransformCustomer === 1 || !clueChangeStatus
    },
    {
      title: '领取线索',
      type: 'clue_get',
      icon: clue_get,
      disabled: detail?.isTransformCustomer === 1 || detail?.leadsInfo?.pond == 2 || !clueGet
    },
    {
      title: '转移线索',
      type: 'clue_transfer',
      icon: clue_transfer,
      disabled: detail?.isTransformCustomer === 1 || !clueTransfer
    },
    {
      title: '释放线索',
      type: 'clue_release',
      icon: clue_release,
      disabled: detail?.isTransformCustomer === 1 || detail?.leadsInfo?.pond == 1 || !clueRelease
    },
    {
      title: '拨打电话',
      type: 'clue_call',
      icon: clue_call,
      disabled: detail?.isTransformCustomer === 1 || !callPhone
    },
    {
      title: '编辑线索',
      type: 'clue_edit',
      icon: clue_edit,
      disabled: detail?.isTransformCustomer === 1 || !editClue
    },
    {
      title: '删除线索',
      type: 'clue_del',
      icon: clue_del,
      disabled: detail?.isTransformCustomer === 1 || detail?.leadsInfo?.pond == 1 || !isDeleteClue
    }
  ];

  useDidShow(() => {
    const data = getData('selectValue');
    if (data) {
      confirmOpertions(data.selectPageData?.name, getData('selectValue').selectList);
      resetData('selectValue');
    }
  });

  /** 操作成功 */
  const opertionSuccess = (type?: string) => {
    Taro.showToast({
      mask: true,
      icon: 'none',
      title: '操作成功'
    });
    setMoreVisible(false);
    setTimeout(() => {
      onChange?.(type);
    }, 1500);
    metaValueRef.current = {};
  };

  /** 确认操作 */
  const confirmOpertions = async (type: string, data?: any) => {
    try {
      if (type === 'clue_change_status') {
        await updateStatus({
          bizId: detail.id,
          status: data?.[0]?.dataKey
        });
        opertionSuccess();
      }

      if (type === 'clue_transfer') {
        await transferClue({
          leadsId: detail?.id,
          notifyPersonId: data?.[0]?.dataKey,
          notifyPersonName: data?.[0]?.dataValue
        });
        opertionSuccess('back');
      }

      if (type === 'clue_release') {
        await release({
          id: detail.id
        });
        opertionSuccess('back');
      }

      if (type === 'clue_del') {
        await deleteClue({
          id: detail.id
        });
        opertionSuccess('back');
      }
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
      setMoreVisible(false);
      Taro.navigateTo({
        url: `/pages/client/add/index?leadsId=${detail.leadsInfo?.id ?? ''}&fromTenantId=${detail.leadsInfo?.fromTenantId ?? ''}`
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
        content: `领取后${businessParameters?.leadsResp?.ruleList?.[0]?.unfollowedDays ?? '-'}天后未跟进，线索将自动转为公共线索`,
        success: async (res) => {
          if (res.confirm) {
            await receive({
              id: detail.id
            });
            Taro.showToast({
              mask: true,
              title: '操作成功'
            });
            opertionSuccess();
          }
        }
      });
    }

    if (type === 'clue_transfer') {
      setData('selectPageData', {
        defaultValue: [],
        mode: 'single',
        title: '选择人员',
        url: '/tenant/getTenantEmployee',
        pageUrl: '/pages/common/select-personnel/index',
        name: 'clue_transfer'
      });
      setMoreVisible(false);
      Taro.navigateTo({
        url: '/pages/common/select-personnel/index'
      });
    }

    if (type === 'clue_release') {
      Taro.showModal({
        title: '释放确认',
        content: '确定要释放该条线索吗？',
        success: async (res) => {
          if (res.confirm) {
            confirmOpertions('clue_release');
          }
        }
      });
    }

    if (type === 'clue_call') {
      setMoreVisible(false);
      setCallPhoneVisible(true);
    }

    if (type === 'clue_edit') {
      setMoreVisible(false);
      Taro.navigateTo({
        url: `/pages/clue/manage/add/index?detailId=${detail.id}`
      });
    }

    if (type === 'clue_del') {
      Taro.showModal({
        title: '删除确认',
        content: '确定要删除该条线索吗？',
        success: async (res) => {
          if (res.confirm) {
            confirmOpertions('clue_del');
          }
        }
      });
    }
  };

  /** 渲染按钮 */
  const renderItem = (item: any, index: number) => {
    return (
      <View
        key={index}
        className={`${styles['modal__item']} items-center`}
        style={{ opacity: item.disabled ? 0.5 : 1 }}
      >
        <TouchableOpacityIcon
          onPress={() => {
            if (item.disabled) {
              return;
            }
            handleOpertions(item.type);
          }}
        >
          <View className='items-center'>
            <Image className={styles['modal__item-icon']} src={item.icon} />
            <Text className={`${styles['modal__item-title']} text-center`}>{item.title}</Text>
          </View>
        </TouchableOpacityIcon>
      </View>
    );
  };

  return (
    <View
      className={`${styles['component']}`}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fff',
        zIndex: 999,
        paddingBottom: insets.bottom < pxTransformNumber(40) ? pxTransformNumber(40) : insets.bottom
      }}
    >
      <View className='flex flex-row justify-between items-center px-32 ps-8'>
        <TouchableOpacityIcon
          onPress={() => {
            if (detail?.isTransformCustomer === 1 || !addClueFollow) {
              return;
            }
            handleOpertions('follow');
          }}
        >
          <View
            className='flex flex-col items-center'
            style={{ opacity: detail?.isTransformCustomer === 1 || !addClueFollow ? 0.5 : 1 }}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              写新跟进
            </Text>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          onPress={() => {
            if (detail?.isTransformCustomer === 1 || !addClueTask) {
              return;
            }
            handleOpertions('task');
          }}
        >
          <View
            className='flex flex-col items-center'
            style={{ opacity: detail?.isTransformCustomer === 1 || !addClueTask ? 0.5 : 1 }}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='plus' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              新建任务
            </Text>
          </View>
        </TouchableOpacityIcon>

        <TouchableOpacityIcon
          onPress={() => {
            if (detail?.isTransformCustomer === 1 || detail?.leadsInfo?.pond == 1 || !changeClient) {
              return;
            }
            handleOpertions('change_client');
          }}
        >
          <View
            className='flex flex-col items-center'
            style={{
              opacity: detail?.isTransformCustomer === 1 || detail?.leadsInfo?.pond == 1 || !changeClient ? 0.5 : 1
            }}
          >
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='user-switch' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              转为客户
            </Text>
          </View>
        </TouchableOpacityIcon>

        <TouchableOpacityIcon
          onPress={() => {
            setMoreVisible(true);
          }}
        >
          <View className='flex flex-col items-center'>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='ellipsis' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content' style={stylesSt.textDefault}>
              更多操作
            </Text>
          </View>
        </TouchableOpacityIcon>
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
          <View
            className={`${styles.page}`}
            onClick={() => {
              setMoreVisible(false);
            }}
          >
            <View
              className={`${styles['page__content']}`}
              style={{
                paddingBottom: insets.bottom < pxTransformNumber(40) ? pxTransformNumber(40) : insets.bottom
              }}
              onClick={(e) => {
                e.stopPropagation?.();
              }}
            >
              <View
                className={`${styles['page__content__header']} flex flex-row justify-center items-center line-bottom text-title`}
                style={{ fontWeight: 500 }}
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
                    style={{
                      color: mergeTheme.brand_primary
                    }}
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

      {!!detail && (
        <CallPhone
          visible={callPhoneVisible}
          baseInfo={{
            phone: detail.phone,
            id: detail.id,
            bizType: '1'
          }}
          onCancel={() => setCallPhoneVisible(false)}
        />
      )}
    </View>
  );
};

export default Component;
