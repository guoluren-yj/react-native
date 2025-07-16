import '@ant-design/react-native';

declare module '@ant-design/react-native' {
  interface IconProps {
    className?: string;
    onClick?: () => void;
  }

  interface TagProps {
    className?: string;
  }

  interface FormItemProps {
    className?: string;
  }

  interface ButtonProps {
    className?: string;
  }
}
