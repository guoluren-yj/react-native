import { WebView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';

interface UrlMap {
  Service: any;
  Privacy: any;
  [key: string]: any;
}

const WebViewUrl: UrlMap = {
  Service: {
    url: 'https://www.baidu.com',
    title: '服务协议'
  },
  Privacy: {
    url: 'https://www.pgyer.com',
    title: '隐私政策'
  }
};

const WebPage = () => {
  const pages = Taro.getCurrentPages();
  const currPage = pages[pages.length - 1];
  const { url } = currPage.options;
  const [webUrl, setUrl] = useState<any>();

  useEffect(() => {
    if (url) {
      Taro.setNavigationBarTitle({
        title: WebViewUrl[url].title
      });
      setUrl(WebViewUrl[url].url);
    }
  }, []);
  const onMessage = () => {};
  return <WebView src={webUrl} onMessage={onMessage} />;
};

export default WebPage;
