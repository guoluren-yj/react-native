import { Steps, WingBlank } from '@ant-design/react-native';
import { View } from '@tarojs/components';

import { pxTransformNumber } from '@/utils/tools';

import CardTitle from '@/components/card-title';
import FollowCard from '@/pages/client/detail/components/followUpRecord/follow-card';

const Step = Steps.Step;
export default () => {
  return (
    <View style={{ marginRight: pxTransformNumber(20) }}>
      <Steps size='small' current={0}>
        {[{ name: 'error' }, {}, {}, {}, {}].map((item: any, index: any) => (
          <Step
            key={index}
            size='small'
            title={
              <View style={{ width: '100%' }}>
                <FollowCard />
              </View>
            }
            renderIcon={() => {
              return null;
            }}
          />
        ))}
      </Steps>
    </View>
  );
};
