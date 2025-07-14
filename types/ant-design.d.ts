import { IconProps, TagNativeProps } from '@ant-design/react-native';

declare module '@ant-design/react-native' {
  interface IconProps {
    className?: string;
  }
  interface TagNativeProps {
    className?: string;
  }
}
