import Taro, { useLoad, useRouter } from '@tarojs/taro';
import { useState } from 'react';
import { WebView } from 'react-native-webview';

type PageProps = {
  url: string;
  title?: string;
};

const Page = () => {
  const pageRouter = useRouter<PageProps>();
  const { url, title = '' } = pageRouter.params;

  const [webUrl, setUrl] = useState<any>();

  useLoad(() => {
    if (title) {
      Taro.setNavigationBarTitle({
        title: title
      });
    }
    if (url) {
      console.info('预览地址 ====>', decodeURIComponent(url));
      setUrl(url);
    }
  });

  const onMessage = () => {};

  return (
    <WebView
      source={{
        uri: webUrl
      }}
      onMessage={onMessage}
      originWhitelist={['*']}
      javaScriptEnabled
      incognito // 清缓存
    />
  );
};

export default Page;
