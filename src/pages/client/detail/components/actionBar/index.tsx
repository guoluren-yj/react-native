import { Icon, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import { APP_CODE } from '@/constants/application';
import type { RootState } from '@/store';
import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { getPermission, getTextByDict, pxTransformNumber } from '@/utils/tools';
import { getData, resetData, setData } from '@/utils/transform';

import {
  claimTenantCustomer,
  focusOnTenantCustomer,
  modifyTenantCustomerAssistant,
  modifyTenantCustomerStage,
  releaseTenantCustomer,
  transferTenantCustomer
} from '@/services/client';

import TouchableOpacityIcon from '@/components/TouchableOpacityIcon';
import ModalPopupSelect from '@/components/modal-popup-select';

import ClientAddInvoice from '@/assets/images/client/add-contract.png';
import ClientAddContract from '@/assets/images/client/add-invoice.png';
import ClientEditBankCard from '@/assets/images/client/edit-bank-card.png';
import ClientEdit from '@/assets/images/client/edit-client.png';
import ClientAddContact from '@/assets/images/client/edit-contact.png';
import ClientEditCooperation from '@/assets/images/client/edit-cooperation.png';
import ClientEditInvoice from '@/assets/images/client/edit-invoice.png';
import ClientFocusOnTenantCustomer from '@/assets/images/client/focus-on-tenant-customer.png';
import ClientFollow from '@/assets/images/client/follow.png';
import ClientGetClient from '@/assets/images/client/get-client.png';
import ClientMoveWaters from '@/assets/images/client/move-waters.png';
import ClientStage from '@/assets/images/client/stage.png';
import ClientStartClient from '@/assets/images/client/start-client.png';
import ClientTask from '@/assets/images/client/task.png';
import ClientTransferCustomers from '@/assets/images/client/transfer-customers.png';

import styles from './index.module.scss';

const stylesSt = StyleSheet.create({
  textDefault: {
    marginTop: pxTransformNumber(8),
    fontSize: pxTransformNumber(22),
    color: mergeTheme.colorGray10
  }
});

type PageProps = {
  detail: any;
  loadDetail: () => void;
};

const Page: React.FC<PageProps> = (props) => {
  const { t } = useTranslation(['client', 'common']);
  const insets = useSafeAreaInsets();
  const { fullDict, user } = useSelector((state: RootState) => {
    return {
      fullDict: state.dict.fullDict,
      user: state.user
    };
  });
  const btnList = useSelector((state: RootState) => state.user.functionCodeList);
  const { detail = {}, loadDetail } = props;
  /** 选择弹窗 */
  const [modalVisible, setModalVisible] = useState<any>(null);
  /** 选择弹窗 */
  const [modalOpertionVisible, setModalOpertionVisible] = useState<any>(null);
  const metaValueRef = useRef<{
    dict?: string;
    type?: string;
  }>({});

  const addClientFollow = getPermission(btnList, `${APP_CODE}100010`);
  const addClientTask = getPermission(btnList, `${APP_CODE}100011`);
  const isCallPhone = getPermission(btnList, `${APP_CODE}100012`);
  const isStage = getPermission(btnList, `${APP_CODE}100014`);
  const isTransferCustomers = getPermission(btnList, `${APP_CODE}100015`);
  const isGetClient = getPermission(btnList, `${APP_CODE}100016`);
  const isMoveWaters = getPermission(btnList, `${APP_CODE}100017`);
  const isEditCooperation = getPermission(btnList, `${APP_CODE}100018`);
  const isFocusOnTenantCustomer = getPermission(btnList, `${APP_CODE}100019`);
  const isEditClient = getPermission(btnList, `${APP_CODE}100013`);
  const isEditBankCard = getPermission(btnList, `${APP_CODE}100020`);
  const isEditInvoice = getPermission(btnList, `${APP_CODE}100021`);
  const isAddContact = getPermission(btnList, `${APP_CODE}100024`);
  const isStartClient = getPermission(btnList, `${APP_CODE}100022`);
  const isAddContract = getPermission(btnList, `${APP_CODE}100023`);
  const isAddInvoice = getPermission(btnList, `${APP_CODE}100027`);

  const confirmOpertions = async (type: string, data: any) => {
    if (type === 'stage') {
      await modifyTenantCustomerStage({
        tenantCustomerId: detail.id,
        stage: data && data[0]?.dataKey
      });
      Taro.showToast({
        mask: true,
        title: t('common:message.actionSuccess'),
        duration: 1000
      });
      setModalOpertionVisible(false);
      setTimeout(() => {
        loadDetail();
      }, 1000);
      metaValueRef.current = {};
    }

    if (type === 'transferCustomers') {
      setModalOpertionVisible(false);
      await transferTenantCustomer({
        tenantCustomerId: detail?.id,
        targetUserId: data && data[0]?.dataKey,
        targetUserName: data && data[0]?.dataValue
      });

      Taro.showToast({
        mask: true,
        title: t('common:message.actionSuccess'),
        duration: 1000
      });
      setModalOpertionVisible(false);
      setTimeout(() => {
        Taro.switchTab({ url: 'pages/client/list/index' });
      }, 1000);
      metaValueRef.current = {};
    }

    if (type === 'editCooperation') {
      setModalOpertionVisible(false);
      const assistantList = data.map((item: any) => ({
        userId: item.dataKey,
        userName: item.dataValue
      }));
      await modifyTenantCustomerAssistant({
        tenantCustomerId: detail?.id,
        assistantList: assistantList
      });

      Taro.showToast({
        mask: true,
        title: t('common:message.actionSuccess'),
        duration: 1000
      });
      setModalOpertionVisible(false);
      setTimeout(() => {
        loadDetail();
      }, 1000);
      metaValueRef.current = {};
    }
  };

  const opertions = async (type: string) => {
    if (type === 'follow') {
      const { id, companyName, starRating, stage } = detail;
      const params = {
        sysIdentityConfigIds: [
          {
            dataKey: id,
            dataValue: encodeURIComponent(companyName)
          }
        ],
        star_rating: starRating,
        stage: [
          {
            dataKey: stage,
            dataValue: getTextByDict(fullDict['crm.customer.stage'], `${stage || ''}`)
          }
        ]
      };
      setModalOpertionVisible(false);
      Taro.navigateTo({ url: `/pages/client/add-follow/index?defaultValue=${JSON.stringify(params)}&id=${id}` });
    }

    if (type === 'task') {
      const { id } = detail;
      setModalOpertionVisible(false);
      Taro.navigateTo({ url: `/pages/client/add-task/index?id=${id || ''}` });
    }

    if (type === 'stage') {
      metaValueRef.current.dict = 'crm.customer.stage';
      metaValueRef.current.type = type;
      setModalVisible(true);
    }

    if (type === 'getClient') {
      const days = user?.businessParameters?.publicResp?.ruleList?.[0]?.unfollowedDays || null;
      Taro.showModal({
        title: t('client.clientDetail.actionBar.confirmReceive'),
        content: days ? t('client.clientDetail.actionBar.confirmReceiveContent', { days }) : '',
        confirmText: t('common:button.confirm'),
        cancelText: t('common:button.cancel'),
        success: async (res) => {
          if (res.confirm) {
            await claimTenantCustomer({
              tenantCustomerId: detail.id
            });
            Taro.showToast({
              mask: true,
              title: t('common:message.actionSuccess'),
              duration: 1500
            });
            setModalOpertionVisible(false);
            setTimeout(() => {
              loadDetail();
            }, 1500);
          }
        }
      });
    }

    if (type === 'moveWaters') {
      const callBack = async () => {
        await releaseTenantCustomer({
          tenantCustomerId: detail.id
        });
        Taro.showToast({
          mask: true,
          title: t('common:message.actionSuccess'),
          duration: 1500
        });
        setModalOpertionVisible(false);
        setTimeout(() => {
          Taro.switchTab({ url: 'pages/client/list/index' });
        }, 1000);
      };
      const fn = () => {
        Taro.showModal({
          title: t('client.clientDetail.actionBar.moveWatersConfirm'),
          content: t('client.clientDetail.actionBar.moveWatersConfirmContent'),
          confirmText: t('common:button.confirm'),
          cancelText: t('common:button.cancel'),
          success: async (res) => {
            if (res.confirm) {
              callBack();
            }
          }
        });
      };
      if (detail.principalIdValue) {
        fn();
      } else {
        callBack();
      }
    }

    if (type === 'transferCustomers') {
      setData('selectPageData', {
        defaultValue: [],
        mode: 'single',
        title: t('common:navigatorTopText.seletePerson'),
        url: '/tenant/getTenantEmployee',
        pageUrl: '/pages/common/select-personnel/index',
        name: 'transferCustomers'
      });
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: '/pages/common/select-personnel/index'
      });
    }

    if (type === 'editCooperation') {
      const collaboratePersons = detail?.collaboratePersons?.split(',') || [];
      const defaultValue = detail?.collaborateIds?.map((item: string, index: number) => {
        return {
          dataKey: `${item}`,
          dataValue: collaboratePersons[index]
        };
      });
      setData('selectPageData', {
        defaultValue,
        mode: 'multiple',
        title: t('common:navigatorTopText.seletePerson'),
        url: '/tenant/getTenantEmployee',
        pageUrl: '/pages/common/select-personnel/index',
        name: 'editCooperation'
      });
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: '/pages/common/select-personnel/index'
      });
    }

    if (type === 'focusOnTenantCustomer') {
      if (detail.focusFlag == 0) {
        await focusOnTenantCustomer({
          tenantCustomerId: detail.id,
          focus: true
        });
        Taro.showToast({
          mask: true,
          title: t('common:message.actionSuccess'),
          duration: 1500
        });
        setModalOpertionVisible(false);
        setTimeout(() => {
          loadDetail();
        }, 1500);
      } else {
        Taro.showModal({
          title: t('client.clientDetail.actionBar.cancelFollowConfirm'),
          content: t('client.clientDetail.actionBar.cancelFollowConfirmContent'),
          confirmText: t('common:button.confirm'),
          cancelText: t('common:button.cancel'),
          success: async (res) => {
            if (res.confirm) {
              await focusOnTenantCustomer({
                tenantCustomerId: detail.id,
                focus: false
              });
              Taro.showToast({
                mask: true,
                title: t('common:message.actionSuccess'),
                duration: 1500
              });
              setModalOpertionVisible(false);
              setTimeout(() => {
                loadDetail();
              }, 1500);
            }
          }
        });
      }
    }

    if (type === 'editClient') {
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: `/pages/client/add/index?clientId=${detail?.id}&enableUpdateName=${detail?.enableUpdateName}`
      });
    }

    if (type === 'addContact') {
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: `/pages/client/contact/add/index?tenantCustomerId=${detail?.id}`
      });
    }

    if (type === 'editBankCard') {
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: `/pages/client/edit-bank-card/index?tenantCustomerId=${detail?.id}&tenantCustomerName=${detail?.companyName}`
      });
    }

    if (type === 'editInvoice') {
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: `/pages/client/edit-make-invoice/index?tenantCustomerId=${detail?.id}&tenantCustomerName=${detail?.companyName}`
      });
    }

    if (type === 'startClient') {
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: `/pages/client/activate-customer-personage/index?id=${detail?.id}&type=${detail?.companyType}`
      });
    }

    if (type === 'addContract') {
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: `/pages/client/contract/add/index?tenantCustomerId=${detail?.id}&tenantCustomerName=${detail?.companyName}`
      });
    }

    if (type === 'addInvoice') {
      setModalOpertionVisible(false);
      Taro.navigateTo({
        url: `/pages/client/invoice/add/index?tenantCustomerId=${detail?.id}`
      });
    }
  };

  const Arr = [
    {
      title: t('client.clientDetail.actionBar.writeNewFollow'),
      type: 'follow',
      icon: ClientFollow,
      disabled: !addClientFollow
    },
    {
      title: t('client.clientDetail.actionBar.newTask'),
      type: 'task',
      icon: ClientTask,
      disabled: !addClientTask
    },
    {
      title: t('client.clientDetail.actionBar.changeStage'),
      type: 'stage',
      icon: ClientStage,
      disabled: !isStage
    },
    {
      title: t('client.clientDetail.actionBar.transferCustomers'),
      type: 'transferCustomers',
      icon: ClientTransferCustomers,
      disabled: detail?.collaborateIds?.includes(user?.userInfo?.userId) || !isTransferCustomers
    },
    {
      title: t('client.clientDetail.actionBar.receiveCustomer'),
      type: 'getClient',
      icon: ClientGetClient,
      disabled: detail?.pond == 2 || !isGetClient
    },
    {
      title: t('client.clientDetail.actionBar.moveWaters'),
      type: 'moveWaters',
      icon: ClientMoveWaters,
      disabled: detail?.pond != 2 || detail?.collaborateIds?.includes(user?.userInfo?.userId) || !isMoveWaters
    },
    {
      title: t('client.clientDetail.actionBar.editCollaborate'),
      type: 'editCooperation',
      icon: ClientEditCooperation,
      disabled: detail?.pond != 2 || detail?.collaborateIds?.includes(user?.userInfo?.userId) || !isEditCooperation
    },
    {
      title:
        detail?.focusFlag == 0
          ? t('client.clientDetail.actionBar.focusOnTenantCustomer')
          : t('client.clientDetail.actionBar.cancelFollow'),
      type: 'focusOnTenantCustomer',
      icon: ClientFocusOnTenantCustomer,
      disabled:
        detail?.pond != 2 ||
        (detail?.principalIdValue != user?.userInfo?.userName &&
          !detail?.collaborateIds?.includes(user?.userInfo?.userId)) ||
        !isFocusOnTenantCustomer
    },
    {
      title: t('client.clientDetail.actionBar.editCustomer'),
      type: 'editClient',
      icon: ClientEdit,
      disabled: !isEditClient
    },
    {
      title: t('client.clientDetail.actionBar.editBankCard'),
      type: 'editBankCard',
      icon: ClientEditBankCard,
      disabled: !isEditBankCard
    },
    {
      title: t('client.clientDetail.actionBar.editInvoice'),
      type: 'editInvoice',
      icon: ClientEditInvoice,
      disabled: !isEditInvoice
    },
    {
      title: t('client.clientDetail.actionBar.addContact'),
      type: 'addContact',
      icon: ClientAddContact,
      disabled: !isAddContact
    },
    {
      title: t('client.clientDetail.actionBar.startClient'),
      type: 'startClient',
      icon: ClientStartClient,
      disabled: detail?.status == 1 || !isStartClient || !detail?.principalIdValue
    },
    {
      title: t('client.clientDetail.actionBar.addContract'),
      type: 'addContract',
      icon: ClientAddInvoice,
      disabled: !isAddContract
    },
    {
      title: t('client.clientDetail.actionBar.addInvoice'),
      type: 'addInvoice',
      icon: ClientAddContract,
      disabled: !isAddInvoice
    }
  ];

  useDidShow(() => {
    const data = getData('selectValue');
    if (data) {
      confirmOpertions(data.selectPageData?.name, getData('selectValue').selectList);
      resetData('selectValue');
    }
  });

  const renderItem = (item: any, index: number) => {
    return (
      <View
        key={index}
        className={`${styles['modal__item']} items-center`}
        style={{ opacity: item.disabled ? 0.5 : 1, width: '25%' }}
      >
        <TouchableOpacityIcon
          onPress={() => {
            if (item.disabled) {
              return;
            }
            opertions(item.type);
          }}
        >
          <View className='items-center'>
            <Image className={styles['modal__item-icon']} src={item.icon} />
            <Text className={`${styles['modal__item-title']} text-center`} style={{ width: 'auto' }}>
              {item.title}
            </Text>
          </View>
        </TouchableOpacityIcon>
      </View>
    );
  };

  return (
    <View
      className={`${styles['page__footer']}`}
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
      <View className='flex flex-row justify-between items-start px-32 ps-8'>
        <TouchableOpacityIcon
          styles={{ width: '25%' }}
          onPress={() => {
            if (!addClientFollow) {
              return;
            }
            opertions('follow');
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: addClientFollow ? 1 : 0.5 }}>
            <View className='flex flex-col items-center'>
              <View style={{ borderRadius: pxTransformNumber(16) }}>
                <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
              </View>
              <Text className='text-content text-center' style={stylesSt.textDefault}>
                {t('client.clientDetail.actionBar.writeNewFollow')}
              </Text>
            </View>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          styles={{ width: '25%' }}
          onPress={() => {
            if (!addClientTask) {
              return;
            }
            opertions('task');
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: addClientTask ? 1 : 0.5 }}>
            <View className='flex flex-col items-center'>
              <View style={{ borderRadius: pxTransformNumber(16) }}>
                <Icon name='plus' color={mergeTheme.colorGray10} size={iconSize} />
              </View>
              <Text className='text-content text-center' style={stylesSt.textDefault}>
                {t('client.clientDetail.actionBar.newTask')}
              </Text>
            </View>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          styles={{ width: '25%' }}
          onPress={() => {
            if (!isStage) {
              return;
            }
            opertions('stage');
          }}
        >
          <View className='flex flex-col items-center' style={{ opacity: isStage ? 1 : 0.5 }}>
            <View className='flex flex-col items-center'>
              <View style={{ borderRadius: pxTransformNumber(16) }}>
                <Icon name='reload' color={mergeTheme.colorGray10} size={iconSize} />
              </View>
              <Text className='text-content text-center' style={stylesSt.textDefault}>
                {t('client.clientDetail.actionBar.changeStage')}
              </Text>
            </View>
          </View>
        </TouchableOpacityIcon>
        <TouchableOpacityIcon
          styles={{ width: '25%' }}
          onPress={() => {
            setModalOpertionVisible(true);
          }}
        >
          <View className='flex flex-col items-center'>
            <View style={{ borderRadius: pxTransformNumber(16) }}>
              <Icon name='ellipsis' color={mergeTheme.colorGray10} size={iconSize} />
            </View>
            <Text className='text-content text-center' style={stylesSt.textDefault}>
              {t('client.clientDetail.actionBar.moreOperation')}
            </Text>
          </View>
        </TouchableOpacityIcon>
      </View>

      {/* 弹框操作 */}

      {modalOpertionVisible && (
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
              setModalOpertionVisible(false);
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
                {t('client.clientDetail.actionBar.moreOperation')}
              </View>
              <View className={`${styles['modal__list']} flex flex-col`}>
                <View className='flex flex-row flex-wrap'>{Arr.map((item, index) => renderItem(item, index))}</View>
              </View>
              <View
                className={`${styles['page__content__container']}`}
                style={{
                  paddingBottom: insets.bottom
                }}
              >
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
                      setModalOpertionVisible(false);
                    }}
                  >
                    {t('client.clientDetail.actionBar.cancel')}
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

export default Page;
