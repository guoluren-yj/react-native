import { Button, Checkbox, Icon, Input, Modal } from '@ant-design/react-native';
import { Image, Text, View } from '@tarojs/components';
import Taro, { pxTransform } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { RootState } from '@/store';
import { mergeTheme } from '@/theme';
import fetchApi from '@/utils/http';
import { PHONE } from '@/utils/validate';

import CardIcon from '@/components/card-icon';
import ChechBoxTag from '@/components/checkbox-tag';
import FooterBtn from '@/components/footer-btn';

import CallIcon from '@/assets/images/common/call_icon.png';

import styles from './index.module.scss';

type Tprops = {
  type: number;
  baseInfo?: any;
  onCancel: () => void;
  calllAction: (newPhone: string) => void;
};
export default (props: Tprops) => {
  const { t } = useTranslation(['components', 'common']);

  const { baseInfo, onCancel, calllAction } = props;
  const ThemeColor = mergeTheme.brand_primary;
  const { companyInfo, userInfo } = useSelector((state: RootState) => state.user);
  const [inputPhone, setInputPhone] = useState('');
  /** 是否已虚拟 */
  const [isEncrypted, setIsEncrypted] = useState<boolean>(false);
  /** 是否是合法手机号 */
  const [isPhone, setIsPhone] = useState<boolean>(false);
  /** 合法手机号赋值 */
  const [phone, setPhone] = useState<string>('');
  /** 虚拟手机号赋值 */
  const [virtualPhone, setVirtualPhone] = useState<string>('');
  /** 脱敏手机号 */
  const [maskingPhone, setMaskingPhone] = useState<string>('');
  /** 虚拟号归属地相关 */
  const [showEncryptPool, setShowEncryptPool] = useState({
    /** 是否显示虚拟号归属地选择modal */
    showEncryptPoolModal: false,
    /** 选择的虚拟号归属城市 */
    selectedRevertCity: '',
    /** 选择的虚拟号归属城市poolkey */
    selectedPoolKey: ''
  });

  /** 解绑号码确认 */
  const [phoneIsBinded, setPhoneIsBinded] = useState({
    /** 是否显示解绑号码确认modal */
    showPhoneIsBindedModal: false,
    /** 号码绑定对象 */
    phoneIsBindedTo: ''
  });

  /** 确认消费虚拟号 */
  const [encryptedPhoneAmount, setEncryptedPhoneAmount] = useState({
    /** 是否显示确认消费虚拟号modal */
    showEncryptedPhoneAmountModal: false,
    /** 是否记住,30天内不提示 */
    rememberChoice: false
  });

  /** 号码池数据 */
  const [phonePoolArray, setPhonePoolArray] = useState<any[]>([]);

  /** 绑定成功后的虚拟号归属城市 */
  const [bindedRevertCity, setBindedRevertCity] = useState('');

  useEffect(() => {
    fetchWorkPhone();
  }, [baseInfo?.phone]);

  const setLoading = (loading: boolean) => {
    if (loading) {
      Taro.showLoading({ title: t('common:message.loading') });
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
        if (res.data && res.data.telphone && res.data.telphone !== '') {
          setLoading(false);
          const start = `${res.data.telphone?.slice(0, 3)} `;
          const center = `${res.data.telphone?.slice(3, 7)}`;
          const end = ` ${res.data.telphone?.slice(7, 11)}`;
          const newInputPhone = `${start}${center}${end}`;
          setInputPhone(newInputPhone);

          if (res.data.phoneX) {
            // 有隐私号时，显示隐私号界面
            const workPhone = res.data.telphone;
            const newPhone = res.data.phoneX ?? '';
            const newStart = `${newPhone.slice(0, 3)} `;
            const newCenter = `${newPhone.slice(3, 7)}`;
            const newEnd = ` ${newPhone.slice(7, 11)}`;
            setIsEncrypted(true);
            setMaskingPhone(`${workPhone.slice(0, 3)}****${workPhone.slice(7, 11)}`);
            setVirtualPhone(`${newStart}${newCenter}${newEnd}`);
            setBindedRevertCity(res.data.revertCity ?? '');
          } else {
            // 工作手机号存在，且无隐私号时，才去检查号码是否已绑定
            res.data.telphone && checkPhoneIsBinded(newInputPhone);
          }
        } else {
          setLoading(false);
        }
      }
    } catch (e) {
      setLoading(false);
    }
  };

  /**第一步
   * 检查号码是否已绑定，及处理相关逻辑
   * 若工作号被使用过（如：已绑定过虚拟号），则出现modal
   */
  const checkPhoneIsBinded = async (newInputPhone: string) => {
    const workPhone = newInputPhone.replaceAll(' ', '');

    try {
      const res = await fetchApi(
        'POST',
        '/protection/work/tel/validWorkCode',
        {
          companyId: companyInfo.companyId,
          ifMobile: false,
          ifTip: true,
          phoneB: baseInfo.phone, // 客户号码
          telphone: workPhone, // 输入的工作手机号
          userId: userInfo.userId,
          userName: userInfo.userName
        },
        {
          customHost: 'MossRecruit',
          customService: 'Privacy'
        }
      );
      if (res.result === 0) {
        if (res.data.ifTip) {
          // 出现解绑工作号modal
          setPhoneIsBinded({
            ...phoneIsBinded,
            phoneIsBindedTo: res.data.userName,
            showPhoneIsBindedModal: true
          });
        } else {
          // 否则允许生成隐私号
          setPhone(workPhone);
          setIsPhone(true);
        }
      }
    } catch (e) {}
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
        '/protection/work/tel/validPrivacyCodeIfSurplus',
        {
          companyId: companyInfo.companyId,
          ifMobile: false,
          ifTip: true,
          phoneB: baseInfo.phone, // 客户号码
          telphone: workPhone, // 输入的工作手机号
          userId: userInfo.userId,
          userName: userInfo.userName
        },
        {
          customHost: 'MossRecruit',
          customService: 'Privacy'
        }
      );
      if (res.data.ifTip) {
        if (res.data.tipType === 2) {
          // 隐私号剩余数量可用，弹出确认消耗一次隐私号modal
          setEncryptedPhoneAmount({
            ...encryptedPhoneAmount,
            showEncryptedPhoneAmountModal: true
          });
        }
      } else {
        confirmCostPrivacyNumber();
      }
    } catch (e) {}
  };

  /** 第三步
   * @description 确认消耗
   * @description 如果默认绑定，接口不返回号码池，直接绑定成功
   * @description 否则返回号码池
   * @description 入参swagger有缺失，见README.md
   */
  const confirmCostPrivacyNumber = async () => {
    const workPhone = inputPhone.replaceAll(' ', '');
    try {
      setLoading(true);
      const res = await fetchApi(
        'POST',
        '/protection/phoneX/get',
        {
          businessCode: baseInfo?.id,
          businessType: baseInfo?.bizType === '1' ? 'crm_leads_call_contact' : 'crm_customer_call_contact',
          companyId: companyInfo.companyId,
          phoneB: baseInfo.phone, // 客户号码
          telphone: workPhone, // 输入的工作手机号
          userId: userInfo.userId,
          userName: userInfo.userName,
          ifMobile: false,
          ifNotTip: encryptedPhoneAmount.rememberChoice,
          ...(showEncryptPool.selectedRevertCity
            ? {
                cityName: showEncryptPool.selectedRevertCity,
                poolKey: showEncryptPool.selectedPoolKey
              }
            : {})
        },
        {
          customHost: 'MossRecruit',
          customService: 'Privacy'
        }
      );
      if (res.result === 0) {
        setLoading(false);
        //返回隐私号信息类型：1:正常；2:选择号码池
        if (res.data.type === 2) {
          setPhonePoolArray(res.data.items || []);
          // 显示虚拟号归属地modal
          setShowEncryptPool({
            ...showEncryptPool,
            showEncryptPoolModal: true,
            selectedPoolKey: '',
            selectedRevertCity: ''
          });
          // 关闭确认消耗隐私权益modal
          setEncryptedPhoneAmount({
            ...encryptedPhoneAmount,
            showEncryptedPhoneAmountModal: false
          });
        } else {
          // 关闭虚拟号归属地modal
          setShowEncryptPool({
            ...showEncryptPool,
            showEncryptPoolModal: false,
            selectedPoolKey: '',
            selectedRevertCity: ''
          });
          // 关闭确认消耗隐私权益modal
          setEncryptedPhoneAmount({
            ...encryptedPhoneAmount,
            showEncryptedPhoneAmountModal: false
          });
          // 重置号码归属池
          setPhonePoolArray([]);
          // 绑定成功
          const newPhone = res.data.items[0]?.phoneX ?? '';
          const start = `${newPhone.slice(0, 3)} `;
          const center = `${newPhone.slice(3, 7)}`;
          const end = ` ${newPhone.slice(7, 11)}`;
          setIsEncrypted(true);
          setMaskingPhone(`${workPhone.slice(0, 3)}****${workPhone.slice(7, 11)}`);
          setVirtualPhone(`${start}${center}${end}`);
          setBindedRevertCity(res.data.items[0]?.revertCity ?? '');
        }
      }
    } catch (e) {
      setLoading(false);
      // 关闭虚拟号归属地modal
      setShowEncryptPool({
        ...showEncryptPool,
        selectedPoolKey: '',
        selectedRevertCity: ''
      });
    }
  };

  /** 修改工作手机 */
  const editPhone = () => {
    setIsEncrypted(false);
    setVirtualPhone('');
    setInputPhone('');
  };

  /** 校验手机号 */
  const onPhoneChange = async (value: any) => {
    const newPhone = value;
    const validResult = await PHONE.test(phone.replaceAll(' ', ''));
    setIsPhone(validResult ? true : false);
    setPhone(validResult ? newPhone : '');
    setInputPhone(newPhone);
    if (validResult) {
      // 手机号实时校验成功后，校验是否已绑定虚拟号
      checkPhoneIsBinded(newPhone);
    }
  };

  const renderCallPhone = () => {
    return (
      <>
        <Text className='text-subtitle'>{t('components:callPhone.privacyPhone.callPhone.title')}</Text>
        <View className={styles['component-input-box']}>
          <View className={`flex flex-row align-center ${styles['component__phone-box']}`}>
            <View className={`${styles['component__phone-box-left-box']}`}>
              <Text className={`${styles['component__phone-box-left-box-text']}`}>
                {t('components:callPhone.privacyPhone.callPhone.type')}
              </Text>
            </View>
            <Text className={`${styles['component__phone-box-phone-text']}`}>{virtualPhone}</Text>
            <View className={`${styles['component__phone-box-right-box']}`} style={{ backgroundColor: ThemeColor }}>
              <Text className={`${styles['component__phone-box-right-box-title']}`}>{bindedRevertCity}</Text>
            </View>
          </View>
        </View>
        <Button
          type='primary'
          style={{ borderRadius: 36, width: '100%', backgroundColor: ThemeColor, borderWidth: 0 }}
          onPress={() => {
            calllAction(virtualPhone);
          }}
        >
          {t('components:callPhone.privacyPhone.callPhone.buttonTitle')}
        </Button>
        <Text className='text-hint mt-32' onClick={editPhone}>
          {t('components:callPhone.privacyPhone.callPhone.currentPhone')}
          {maskingPhone}{' '}
          <Text style={{ color: ThemeColor }}> {t('components:callPhone.privacyPhone.callPhone.edit')}</Text>
        </Text>
      </>
    );
  };

  const renderLoadPhone = () => {
    return (
      <>
        <Text className='text-subtitle'>{t('components:callPhone.privacyPhone.loadPhone.title')}</Text>
        <View className={styles['component-input-box']}>
          <Input
            style={{ width: '100%', height: '100%' }}
            styles={{
              prefix: { color: '#000' },
              input: { fontSize: Number(pxTransform(48)), fontWeight: 'bold' }
            }}
            placeholder={t('components:callPhone.privacyPhone.loadPhone.placeholder')}
            textAlign='center'
            placeholderTextColor='#C8C9CC'
            value={inputPhone}
            type='number'
            onChangeText={onPhoneChange}
          />
        </View>
        <Button
          type='primary'
          disabled={inputPhone.length !== 11 && !isPhone}
          style={{ borderRadius: 36, width: '100%', backgroundColor: ThemeColor, borderWidth: 0 }}
          onPress={checkEncryptPhoneAmount}
        >
          {t('components:callPhone.privacyPhone.loadPhone.buttonTitle')}
        </Button>
        <Text className='text-hint mt-32'>{t('components:callPhone.privacyPhone.loadPhone.tips')}</Text>
      </>
    );
  };

  const footerBts = [
    {
      text: t('common:button.confirm'),
      style: { color: '#999' },
      onPress: () => {
        confirmCostPrivacyNumber();
      }
    },
    {
      text: t('common:button.thinkAgain'),
      style: { color: ThemeColor },
      onPress: () => {
        setEncryptedPhoneAmount({
          showEncryptedPhoneAmountModal: false,
          rememberChoice: false
        });
      }
    }
  ];

  const onChange = () => {
    setEncryptedPhoneAmount({
      ...encryptedPhoneAmount,
      rememberChoice: !encryptedPhoneAmount.rememberChoice
    });
  };

  const renderConsumeView = () => {
    return (
      <Modal transparent visible footer={footerBts}>
        <View className='flex flex-col items-center'>
          <Text className=' text-title'>{t('components:callPhone.privacyPhone.consumeView.title')}</Text>
          <Text className=' text-tip mt-16 mb-32'>{t('components:callPhone.privacyPhone.consumeView.content')}</Text>
          <View className=' flex flex-row items-center' onClick={onChange}>
            <View className={styles['component__checkbox']}>
              <Checkbox checked={encryptedPhoneAmount.rememberChoice} onChange={onChange} />
            </View>
            <Text className=' text-content'>{t('components:callPhone.privacyPhone.consumeView.btTitle')}</Text>
          </View>
        </View>
      </Modal>
    );
  };

  const renderMainView = () => {
    return (
      <Modal transparent visible>
        <View className={`flex flex-col items-center ${styles['component']}`}>
          <View className='flex flex-row justify-end w-full' onClick={onCancel}>
            <View className={styles['component-right']}>
              <Icon name='close' color='#C8C9CC' />
            </View>
          </View>
          <CardIcon
            style={{
              width: pxTransform(160),
              height: pxTransform(160),
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: pxTransform(80),
              marginBottom: pxTransform(20)
            }}
          >
            <Image src={CallIcon} className={`${styles['component-icon']}`} />
          </CardIcon>
          {isEncrypted ? renderCallPhone() : renderLoadPhone()}
        </View>
      </Modal>
    );
  };

  const renderSelectCityView = () => {
    return (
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
        <View className={`flex flex-col ${styles['select-city__component']}`}>
          <View className={`${styles['select-city__component__content']}`}>
            <View className={`${styles['select-city__component-top-box']}`}>
              <Text className={`${styles['select-city__component-top-box-title']}`}>
                {t('components:callPhone.privacyPhone.selectCity.tip')}
              </Text>
            </View>
            <Text className=' text-title mt-32'>{t('components:callPhone.privacyPhone.selectCity.select')}</Text>
            <View className=' mt-20'>
              <ChechBoxTag
                allKey=''
                options={phonePoolArray}
                fieldName={{ keyName: 'revertCity', valueName: 'poolKey' }}
                onChange={(res) => {
                  const selectedCity: any = phonePoolArray.find((item: any) => item.poolKey === res[0]);
                  setShowEncryptPool({
                    ...showEncryptPool,
                    selectedRevertCity: selectedCity?.revertCity,
                    selectedPoolKey: selectedCity?.poolKey
                  });
                }}
              />
            </View>
          </View>
          <FooterBtn
            onCancel={() => {
              setShowEncryptPool({ ...showEncryptPool, showEncryptPoolModal: false });
            }}
            onConfirm={confirmCostPrivacyNumber}
          />
        </View>
      </Modal>
    );
  };

  return (
    <>
      {encryptedPhoneAmount.showEncryptedPhoneAmountModal
        ? renderConsumeView()
        : showEncryptPool.showEncryptPoolModal
          ? null
          : renderMainView()}
      {showEncryptPool.showEncryptPoolModal ? renderSelectCityView() : null}
    </>
  );
};
