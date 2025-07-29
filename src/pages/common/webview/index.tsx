import { WebView } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import { useState } from 'react';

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

  return <WebView src={webUrl} onMessage={onMessage} />;
};

export default Page;
