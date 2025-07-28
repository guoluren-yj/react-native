import { Button, Icon, Input, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import fetchApi from '@/utils/http';

import CallIcon from '@/assets/images/common/call_icon.png';

import styles from './index.module.scss';

type Tprops = {
  type: number;
  phone?: string;
  onCancel: () => void;
  calllAction: (newPhone: string) => void;
  loadPrivacyPhone: () => void;
};
export default (props: Tprops) => {
  const { phone, onCancel, calllAction, loadPrivacyPhone, type } = props;
  const ThemeColor = mergeTheme.colorBrand6;
  const { companyInfo, userInfo } = useSelector((state: RootState) => state.user);
  const baseInfo: any = { phone };
  const [inputPhone, setInputPhone] = useState('');

  useEffect(() => {
    fetchWorkPhone();
  }, [phone]);

  const setLoading = (loading: boolean) => {
    if (loading) {
      Taro.showLoading({ title: '加载中' });
    } else {
      Taro.hideLoading();
    }
  };

  /** 获取工作手机号 等于第一步 */
  const fetchWorkPhone = async () => {
    setLoading(true);
    try {
      const res = await fetchApi(
        'GET',
        `/protection/work/tel/query?companyId=${companyInfo.companyId}&userId=${userInfo.userId}&phoneB=${baseInfo.phone}`,
        null,
        {
          customHost: 'MossRecruit',
          customService: 'Privacy'
        }
      );
      if (res.result === 0) {
        if (res.data && res.data.telphone) {
          setLoading(false);
          const start = `${res.data.telphone?.slice(0, 3)} `;
          const center = `${res.data.telphone?.slice(3, 7)}`;
          const end = ` ${res.data.telphone?.slice(7, 11)}`;
          setInputPhone(`${start}${center}${end}`);

          if (res.data.phoneX) {
            // 有隐私号时，显示隐私号界面
            const workPhone = res.data.telphone;
            // const phone = res.data.phoneX ?? '';
            // const start = `${phone.slice(0, 3)} `;
            // const center = `${phone.slice(3, 7)}`;
            // const end = ` ${phone.slice(7, 11)}`;
            // setIsEncrypted(true);
            // setMaskingPhone(`${workPhone.slice(0, 3)}****${workPhone.slice(7, 11)}`);
            // setVirtualPhone(`${start}${center}${end}`);
            // setBindedRevertCity(res.data.revertCity ?? '');
          } else {
            // 工作手机号存在，且无隐私号时，才去检查号码是否已绑定
            // res.data.telphone && checkPhoneIsBinded();
          }
        } else {
          setLoading(false);
        }
      }
    } catch (e) {
      setLoading(false);
    }
  };

  /**
   * 第二步
   * 校验虚拟号码剩余数量
   */
  const checkEncryptPhoneAmount = async () => {
    const workPhone = inputPhone.replaceAll(' ', '');
    try {
      const res = await fetchApi(
        'POST',
        'privacy/protection/work/tel/validPrivacyCodeIfSurplus',
        {
          companyId: companyInfo.companyId,
          ifMobile: false,
          ifTip: true,
          phoneB: baseInfo.phone, // 客户号码
          telphone: workPhone, // 输入的工作手机号
          userId: userInfo.userId,
          userName: userInfo.realName
        },
        {
          customHost: 'MossRecruit',
          customService: 'Privacy'
        }
      );
      if (res.data.ifTip) {
        if (res.data.tipType === 2) {
          // 隐私号剩余数量可用，弹出确认消耗一次隐私号modal
          // setEncryptedPhoneAmount({
          //   ...encryptedPhoneAmount,
          //   showEncryptedPhoneAmountModal: true
          // });
        }
      } else {
        // confirmCostPrivacyNumber();
      }

      // checkEncryptPhone()
    } catch (e) {
      // console.log(e.detail || ERROR_MESSAGE);
    }
  };

  const renderCallPhone = () => {
    return (
      <>
        <Text className='text-subtitle'>隐私号拨打</Text>
        <View className={styles['component-input-box']}>
          <View className={`flex flex-row align-center ${styles['component__phone-box']}`}>
            <View className={`${styles['component__phone-box-left-box']}`}>
              <Text className={`${styles['component__phone-box-left-box-text']}`}>虚拟号</Text>
            </View>
            <Text className={`${styles['component__phone-box-phone-text']}`}>15871810395</Text>
            <View className={`${styles['component__phone-box-right-box']}`}>
              <Text className={`${styles['component__phone-box-right-box-title']}`}>武汉</Text>
            </View>
          </View>
        </View>
        <Button type='primary' style={{ borderRadius: 36, width: '100%' }} onPress={loadPrivacyPhone}>
          拨打电话
        </Button>
        <Text className='text-hint mt-32'>
          当前工作手机号：135****6699 <Text style={{ color: ThemeColor }}> 修改</Text>
        </Text>
      </>
    );
  };

  const renderLoadPhone = () => {
    return (
      <>
        <Text className='text-subtitle'>生成虚拟号码</Text>
        <View className={styles['component-input-box']}>
          <Input
            style={{ width: '100%', height: '100%' }}
            styles={{
              prefix: { color: '#000' }
            }}
            placeholder='请输入号码'
            textAlign='center'
            placeholderTextColor='#C8C9CC'
            value={inputPhone}
            type='number'
            onChangeText={(text: string) => {
              setInputPhone(text);
            }}
          />
        </View>
        <Button
          type='primary'
          disabled={inputPhone.length !== 11}
          style={{ borderRadius: 36, width: '100%' }}
          onPress={loadPrivacyPhone}
        >
          生成虚拟号码
        </Button>
        <Text className='text-hint mt-32'>为保障通话质量，您的通话可能会被录音</Text>
      </>
    );
  };
  return (
    <Modal transparent visible>
      <View className={`flex flex-col items-center ${styles['component']}`}>
        <View className='flex flex-row justify-end w-full' onClick={onCancel}>
          <View className={styles['component-right']}>
            <Icon name='close' color='#C8C9CC' />
          </View>
        </View>
        <Image src={CallIcon} className={`mb-28 ${styles['component-icon']}`} />
        {type === 1 ? renderCallPhone() : renderLoadPhone()}
      </View>
    </Modal>
  );
};
