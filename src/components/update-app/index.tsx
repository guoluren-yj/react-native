import { useEffect, useState } from 'react';

import Alert from '../alert';
import { updateAction } from './update';

type Tprops = {
  visible: boolean;
  versionInfo: any;
  onCancel: () => void;
};
const UpdateApp = (props: Tprops) => {
  const { visible, versionInfo, onCancel } = props;
  const [footerBts, setFooterBts] = useState<any>([]);
  const onConfirm = () => {
    updateAction(versionInfo.apkUrl);
  };
  const cancel = {
    text: '取消',
    style: { color: '#999' },
    onPress: onCancel
  };
  const confirm = {
    text: '确定',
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
  return visible && <Alert content={versionInfo?.upgradePoint} footerButtons={footerBts}></Alert>;
};
export default UpdateApp;
