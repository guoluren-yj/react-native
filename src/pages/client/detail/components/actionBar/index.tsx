import type { RootState } from '@/store';
import { Icon } from '@ant-design/react-native';
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { mergeTheme } from '@/theme/index';
import { iconSize } from '@/utils/const';
import { pxTransformNumber } from '@/utils/tools';

import { modifyTenantCustomerStage } from '@/services/client';

import ModalPopupSelect from '@/components/modal-popup-select';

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
  const fullDict = useSelector((state: RootState) => state.dict.fullDict);
  const { detail, loadDetail } = props;
  /** 选择弹窗 */
  const [modalVisible, setModalVisible] = useState<any>(null);
  const metaValueRef = useRef<{
    dict?: string;
    type?: string;
  }>({});

  const opertions = (type: string) => {
    if (type === 'follow') {
      const { id, companyName } = detail;
      const params = {
        sysIdentityConfigIds: [
          {
            dataKey: id,
            dataValue: companyName
          }
        ]
      };
      Taro.navigateTo({ url: `/pages/client/add-follow/index?defaultValue=${JSON.stringify(params)}` });
    }

    if (type === 'task') {
      const { id, companyName } = detail;
      const params = {
        sysIdentityConfigIds: [
          {
            dataKey: id,
            dataValue: companyName
          }
        ]
      };
      Taro.navigateTo({ url: `/pages/client/add-task/index?defaultValue=${JSON.stringify(params)}` });
    }

    if (type === 'stage') {
      metaValueRef.current.dict = 'crm.customer.stage';
      metaValueRef.current.type = type;
      setModalVisible(true);
    }
  };

  const confirmOpertions = async (type: string, data: any) => {
    if (type === 'stage') {
      console.log('====>', type, data);
      await modifyTenantCustomerStage({
        tenantCustomerId: detail.id,
        stage: data && data[0]?.dataKey
      });
      Taro.showToast({
        title: '变更成功',
        duration: 2000
      });
      loadDetail?.();
      metaValueRef.current = {};
    }
  };

  return (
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
          className='flex flex-col items-center'
          onClick={() => {
            opertions('follow');
          }}
        >
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='edit' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            写新跟进
          </Text>
        </View>
        <View
          className='flex flex-col items-center'
          onClick={() => {
            opertions('task');
          }}
        >
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='plus' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            新建任务
          </Text>
        </View>
        <View
          className='flex flex-col items-center'
          onClick={() => {
            opertions('stage');
          }}
        >
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='reload' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            变更阶段
          </Text>
        </View>
        <View className='flex flex-col items-center'>
          <View style={{ borderRadius: pxTransformNumber(16) }}>
            <Icon name='ellipsis' color={mergeTheme.colorGray10} size={iconSize} />
          </View>
          <Text className='text-content' style={stylesSt.textDefault}>
            更多操作
          </Text>
        </View>
      </View>

      {/* 弹框 */}

      {/* 单列选择弹框 */}
      {modalVisible && (
        <ModalPopupSelect
          list={fullDict[metaValueRef.current?.dict || '']}
          mode='single'
          onConfirm={(data) => {
            setModalVisible(false);
            console.log('hh', metaValueRef.current?.type || '', data);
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
