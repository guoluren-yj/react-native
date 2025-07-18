import { RootState } from '@/store';
import { shallowEqual, useSelector } from 'react-redux';

import { initDateUtil } from '@/utils/date-util';
import { initLanguage } from '@/utils/i18n';

import ModalPopupSelect from '@/components/modal-popup-select';

// import ModalPopupSelect from '@/components/modal-popup-select';

// 初始化i18next配置
initLanguage();
// 初始化时间工具
initDateUtil();

const mapStateToProps = ({ modalState }: RootState) => ({
  modalState: modalState
});

const Trigger = () => {
  const { modalState } = useSelector(mapStateToProps, shallowEqual);

  return (
    <>
      {/* 全局弹框选择 */}
      {/* {modalState?.modal?.show && <ModalPopupSelect />} */}
    </>
  );
};

export default Trigger;
