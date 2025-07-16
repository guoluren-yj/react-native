import { WebView } from '@tarojs/components';
import Taro, { useLoad, useRouter } from '@tarojs/taro';
import { useEffect, useState } from 'react';

type PageProps = {
  url: string;
  title?: string;
};

const Page = () => {
  const pageRouter = useRouter<PageProps>();
  const { url, title = '' } = pageRouter.params;

  const [webUrl, setUrl] = useState<any>();

  useEffect(() => {
    if (url) {
      Taro.setNavigationBarTitle({
        title: title
      });
      setUrl(url);
    }
  }, []);

  const onMessage = () => {};

  return <WebView src={webUrl} onMessage={onMessage} />;
};

export default Page;
