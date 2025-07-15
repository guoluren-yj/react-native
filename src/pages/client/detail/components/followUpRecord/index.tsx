import { Steps, WingBlank } from '@ant-design/react-native';
import { View } from '@tarojs/components';

import FollowCard from '@/pages/client/components/follow-card';

const Step = Steps.Step;
export default () => {
  return (
    <WingBlank>
      <Steps
        size='small'
        current={0}
        styles={{
          content_s: {
            width: '100%'
          }
        }}
      >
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
    </WingBlank>
  );
};
