import { View } from 'react-native-interactable';

type Tprops = {
  phone?: string;
  onCancel: () => void;
  calllAction: (newPhone: string) => void;
  loadPrivacyPhone: () => void;
};
export default (props: Tprops) => {
  return <View></View>;
};
