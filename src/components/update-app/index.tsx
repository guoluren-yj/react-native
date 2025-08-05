import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Alert from '../alert';
import { updateAction } from './update';

type Tprops = {
  visible: boolean;
  versionInfo: any;
  onCancel: () => void;
};
const UpdateApp = (props: Tprops) => {
  const { t } = useTranslation(['user', 'common']);
  const { visible, versionInfo, onCancel } = props;
  const [footerBts, setFooterBts] = useState<any>([]);
  const onConfirm = () => {
    updateAction(versionInfo.apkUrl, t);
  };
  const cancel = {
    text: t('common:button.cancel'),
    style: { color: '#999' },
    onPress: onCancel
  };
  const confirm = {
    text: t('user.appUpdate.down.update'),
    onPress: onConfirm
  };
  useEffect(() => {
    let list;
    if (visible) {
      if (versionInfo.ifForceUpgrade === 1) {
        list = [confirm];
      } else {
        list = [cancel, confirm];
      }
      setFooterBts(list);
    }
  }, [visible, versionInfo]);
  return (
    visible && (
      <Alert title={t('user.appUpdate.title')} content={versionInfo?.upgradePoint} footerButtons={footerBts}></Alert>
    )
  );
};
export default UpdateApp;
