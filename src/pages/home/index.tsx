// 新建一个函数组件
import { IStore } from '@/src/store/index';
import { setLoading } from '@/src/store/reducer/user';
import { Button } from '@ant-design/react-native';
import { View } from '@tarojs/components';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

const mapStateToProps = ({ user }: IStore) => ({
  user: user
});

const Home = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector(mapStateToProps);

  useEffect(() => {
    console.log(user.loading);
  }, [user]);

  return (
    <View>
      <Button
        onPress={() => {
          console.log('123', t('pages.client.text'));
          dispatch(
            setLoading({
              loading: !user.loading.show,
              name: '测试'
            })
          );
        }}
      >
        点击1111
      </Button>
    </View>
  );
};

export default Home;
