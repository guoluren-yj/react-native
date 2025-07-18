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

  interface InputProps {
    className?: string;
  }

  interface InputItemProps {
    className?: string;
  }

  interface ListProps {
    className?: string;
  }

  interface DatePickerProps {
    className?: string;
  }

  interface ListItemProps {
    className?: string;
  }
}
