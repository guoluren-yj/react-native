import { Icon, IconProps } from '@ant-design/react-native';
import { useDebounceFn } from 'ahooks';
import { TouchableOpacity } from 'react-native';

import { debounce, pxTransformNumber } from '@/utils/tools';

type Props = {
  onPress?: () => void;
  padding?: number; // 扩大点击范围
  children: React.ReactNode;
  styles?: any;
};

const TouchableOpacityIcon = (props: Props) => {
  const { onPress, padding, children, styles } = props;

  const { run } = useDebounceFn(
    () => {
      onPress?.();
    },
    {
      wait: 300
    }
  );

  return (
    <TouchableOpacity
      {...(props || {})}
      onPress={run}
      style={{
        padding: padding || padding === 0 ? pxTransformNumber(padding) : pxTransformNumber(6),
        ...styles
      }}
    >
      {children}
    </TouchableOpacity>
  );
};

export default TouchableOpacityIcon;
